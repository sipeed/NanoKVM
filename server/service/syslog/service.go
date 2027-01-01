package syslog

import (
	"errors"
	"log"
	"net"
	"net/http"
	"net/netip"
	"slices"
	"sync"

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
}

func NewService(cfg config.RemoteSyslog) *Service {
	receiver, err := Start(cfg)
	if err != nil {
		log.Printf("remote syslog disabled: %v", err)
	}
	return &Service{cfg: cfg, receiver: receiver, save: func(next config.RemoteSyslog) error {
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
	if c.ContentType() != gin.MIMEJSON || c.ShouldBindJSON(&req) != nil {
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
	rsp.OkRspWithData(c, gin.H{"records": s.records(false)})
}
