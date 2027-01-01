package syslog

import (
	"context"
	"errors"
	"log"
	"net"
	"net/http"
	"net/netip"
	"slices"
	"strconv"
	"sync"
	"sync/atomic"
	"time"
	"unicode/utf8"

	"NanoKVM-Server/config"
	"NanoKVM-Server/proto"

	"github.com/gin-gonic/gin"
)

// Service owns one active receiver. Configuration changes and shutdown are
// serialised so two archive writers can never operate on the same directory.
type Service struct {
	mu       sync.RWMutex
	cfg      config.RemoteSyslog
	receiver *Receiver
	save     func(config.RemoteSyslog) error
	closed   bool
	reading  atomic.Bool
	readPage func(context.Context, string, Query) (Page, error)
}

func NewService(cfg config.RemoteSyslog) *Service {
	receiver, err := Start(cfg)
	if err != nil {
		log.Printf("remote syslog disabled: %v", err)
	}
	return &Service{cfg: cfg, receiver: receiver, readPage: readArchive, save: func(next config.RemoteSyslog) error {
		return config.Update(func(conf *config.Config) { conf.RemoteSyslog = next })
	}}
}

func (s *Service) Close() {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.closed = true
	s.receiver.Close()
	s.receiver = nil
}

func (s *Service) apply(cfg config.RemoteSyslog) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.closed {
		return errors.New("server is stopping")
	}
	cur := s.cfg
	if cfg.Enabled == (s.receiver != nil) && cur.Enabled == cfg.Enabled && cur.Listen == cfg.Listen && cur.Persist == cfg.Persist &&
		cur.ExposeToMCP == cfg.ExposeToMCP && slices.Equal(cur.Sources, cfg.Sources) {
		return nil
	}

	// Reserve a changed address first. A failed bind or save leaves the
	// current socket, archive and in-memory history untouched.
	var addr netip.AddrPort
	var sources map[netip.Addr]bool
	var conn *net.UDPConn
	if cfg.Enabled {
		var err error
		addr, sources, err = validate(cfg)
		if err != nil {
			return err
		}
		if s.receiver == nil || s.receiver.addr != addr {
			conn, err = net.ListenUDP("udp4", net.UDPAddrFromAddrPort(addr))
			if err != nil {
				return errors.New("could not bind the requested UDP address and port")
			}
		}
	}
	if err := s.save(cfg); err != nil {
		if conn != nil {
			conn.Close()
		}
		log.Printf("save remote syslog settings: %v", err)
		return errors.New("could not save remote syslog settings")
	}
	switch {
	case !cfg.Enabled:
		s.receiver.Close()
		s.receiver = nil
	case conn != nil:
		s.receiver.Close()
		s.receiver = start(cfg, addr, conn, sources)
	default:
		s.receiver.configure(cfg, sources)
	}
	s.cfg = cfg
	return nil
}

func (s *Service) MCPEnabled() bool {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.receiver != nil && s.cfg.ExposeToMCP
}

func (s *Service) records(forMCP bool) []Record {
	s.mu.RLock()
	defer s.mu.RUnlock()
	if s.receiver == nil {
		return []Record{}
	}
	return s.receiver.recent(forMCP)
}

// MCPRecords rechecks access even for a request that began before revocation.
func (s *Service) MCPRecords() []Record { return s.records(true) }

// Readers need to know whether to show the viewer, not the receiver settings.
func (s *Service) GetStatus(c *gin.Context) {
	var rsp proto.Response
	c.Header("Cache-Control", "no-store")
	s.mu.RLock()
	enabled := s.receiver != nil
	s.mu.RUnlock()
	rsp.OkRspWithData(c, gin.H{"enabled": enabled})
}

func (s *Service) GetConfig(c *gin.Context) {
	var rsp proto.Response
	c.Header("Cache-Control", "no-store")
	s.mu.RLock()
	cfg := s.cfg
	cfg.Enabled = s.receiver != nil
	s.mu.RUnlock()
	if cfg.Sources == nil {
		cfg.Sources = []string{}
	}
	rsp.OkRspWithData(c, cfg)
}

func (s *Service) SetConfig(c *gin.Context) {
	var rsp proto.Response
	c.Header("Cache-Control", "no-store")
	c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, 16<<10)
	var req struct {
		Enabled     *bool    `json:"enabled" binding:"required"`
		Listen      string   `json:"listen"`
		Sources     []string `json:"sources"`
		Persist     bool     `json:"persist"`
		ExposeToMCP bool     `json:"exposeToMCP"`
	}
	if c.ContentType() != gin.MIMEJSON || c.ShouldBindJSON(&req) != nil || (*req.Enabled && req.Sources == nil) {
		rsp.ErrRsp(c, -1, "invalid arguments")
		return
	}
	cfg := config.RemoteSyslog{Enabled: *req.Enabled, Listen: req.Listen, Sources: req.Sources, Persist: req.Persist, ExposeToMCP: req.ExposeToMCP}
	if cfg.Sources == nil {
		cfg.Sources = []string{}
	}
	if err := s.apply(cfg); err != nil {
		rsp.ErrRsp(c, -2, err.Error())
		return
	}
	rsp.OkRspWithData(c, cfg)
}

func (s *Service) GetLogs(c *gin.Context) {
	var rsp proto.Response
	c.Header("Cache-Control", "no-store")
	switch c.Query("archive") {
	case "", "false":
		if c.Query("cursor") != "" {
			rsp.ErrRsp(c, -1, "cursor requires archive mode")
			return
		}
		rsp.OkRspWithData(c, Page{Records: s.records(false)})
	case "true":
		n, err := strconv.Atoi(c.DefaultQuery("limit", "50"))
		if err != nil {
			rsp.ErrRsp(c, -1, "invalid limit")
			return
		}
		q := Query{Cursor: c.Query("cursor"), Source: c.Query("source"), Contains: c.Query("contains"), Limit: n}
		page, err := s.saved(c.Request.Context(), q, false)
		if err != nil {
			rsp.ErrRsp(c, -1, err.Error())
			return
		}
		rsp.OkRspWithData(c, page)
	default:
		rsp.ErrRsp(c, -1, "invalid archive mode")
	}
}

// MCPArchive uses the same grant as the live tool. Storage can be switched
// off without making previously saved batches inaccessible.
func (s *Service) MCPArchive(ctx context.Context, q Query) (Page, error) {
	return s.saved(ctx, q, true)
}

func (s *Service) saved(ctx context.Context, q Query, forMCP bool) (Page, error) {
	if q.Limit < 1 || q.Limit > 50 || len(q.Cursor) > 128 || len(q.Source) > 15 ||
		!utf8.ValidString(q.Contains) || utf8.RuneCountInString(q.Contains) > 80 {
		return Page{}, errors.New("invalid archive query")
	}
	// Neither the receiver nor settings changes wait for SD card I/O.
	allowed := func() bool {
		s.mu.RLock()
		defer s.mu.RUnlock()
		return s.receiver != nil && (!forMCP || s.cfg.ExposeToMCP)
	}
	if !allowed() {
		return Page{}, errors.New("archive access disabled")
	}
	if !s.reading.CompareAndSwap(false, true) {
		return Page{}, errors.New("archive busy, retry shortly")
	}
	defer s.reading.Store(false)
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	page, err := s.readPage(ctx, archiveDir, q)
	if errors.Is(err, ErrInvalidCursor) {
		return Page{}, ErrInvalidCursor
	}
	if err != nil || ctx.Err() != nil {
		return Page{}, errors.New("could not read saved messages")
	}
	if !allowed() {
		return Page{}, errors.New("archive access disabled")
	}
	return page, nil
}
