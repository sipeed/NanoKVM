// Package syslog receives UDP syslog from configured hosts. It never feeds
// remote messages into NanoKVM's own logger or interprets the sender's clock.
package syslog

import (
	"bytes"
	"context"
	"errors"
	"log"
	"maps"
	"net"
	"net/netip"
	"strconv"
	"strings"
	"sync"
	"syscall"
	"time"

	"NanoKVM-Server/config"
)

const (
	maxDatagram = 4096
	historySize = 128
)

type Record struct {
	Received string `json:"received"`
	Source   string `json:"source"`
	Message  string `json:"message"`
}

type Receiver struct {
	addr        netip.AddrPort
	conn        *net.UDPConn
	cancel      context.CancelFunc
	done        chan struct{}
	sources     map[netip.Addr]bool
	exposeToMCP bool
	archive     *archive

	mu      sync.Mutex
	history [historySize]Record
	next    int
}

// Start binds the configured UDP socket. A disabled receiver is nil, for
// which Close and MCPTail are both safe.
func Start(cfg config.RemoteSyslog) (*Receiver, error) {
	if !cfg.Enabled {
		return nil, nil
	}
	addr, sources, err := validate(cfg)
	if err != nil {
		return nil, err
	}
	conn, err := net.ListenUDP("udp4", net.UDPAddrFromAddrPort(addr))
	if err != nil {
		if !errors.Is(err, syscall.EADDRNOTAVAIL) {
			return nil, err
		}
		log.Printf("remote syslog waiting for local address %s", addr.Addr())
	}
	return start(cfg, addr, conn, sources), nil
}

func validate(cfg config.RemoteSyslog) (netip.AddrPort, map[netip.Addr]bool, error) {
	addr, err := netip.ParseAddrPort(cfg.Listen)
	if err != nil || !localIPv4(addr.Addr()) || addr.Port() == 0 {
		return addr, nil, errors.New("remoteSyslog.listen requires a local private IPv4 address and UDP port")
	}
	// An explicit empty list permits every sender. Reject missing or null
	// settings so an incomplete update cannot silently remove a restriction.
	if cfg.Sources == nil {
		return addr, nil, errors.New("remoteSyslog.sources is required (use [] to accept any IPv4 sender)")
	}
	sources := make(map[netip.Addr]bool, len(cfg.Sources))
	for _, raw := range cfg.Sources {
		ip, err := netip.ParseAddr(raw)
		if err != nil || !localIPv4(ip) {
			return addr, nil, errors.New("remoteSyslog.sources requires private IPv4 addresses")
		}
		sources[ip] = true
	}
	return addr, sources, nil
}

func start(cfg config.RemoteSyslog, addr netip.AddrPort, conn *net.UDPConn, sources map[netip.Addr]bool) *Receiver {
	ctx, cancel := context.WithCancel(context.Background())
	r := &Receiver{addr: addr, cancel: cancel, done: make(chan struct{})}
	r.configure(cfg, sources)
	go r.run(ctx, addr, conn)
	return r
}

// Keep the socket open when changing storage or visibility. Forget previous
// senders' messages whenever the allowlist changes.
func (r *Receiver) configure(cfg config.RemoteSyslog, sources map[netip.Addr]bool) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if !maps.Equal(r.sources, sources) {
		r.history = [historySize]Record{}
		r.next = 0
	}
	r.sources = sources
	r.exposeToMCP = cfg.ExposeToMCP
	if cfg.Persist && r.archive == nil {
		r.archive = &archive{dir: archiveDir}
	} else if !cfg.Persist && r.archive != nil {
		r.archive.flush(time.Now())
		r.archive = nil
	}
	if r.conn != nil {
		r.conn.SetReadDeadline(time.Now())
	}
}

func localIPv4(a netip.Addr) bool {
	return a.Is4() && (a.IsPrivate() || a.IsLoopback() || a.IsLinkLocalUnicast())
}

func (r *Receiver) Close() {
	if r == nil {
		return
	}
	r.cancel()
	<-r.done
}

func (r *Receiver) run(ctx context.Context, addr netip.AddrPort, conn *net.UDPConn) {
	defer close(r.done)
	// DHCP can complete after NanoKVM-Server starts. Never fall back to a
	// wildcard bind while waiting for the configured address.
	for conn == nil {
		select {
		case <-ctx.Done():
			return
		case <-time.After(10 * time.Second):
			var err error
			conn, err = net.ListenUDP("udp4", net.UDPAddrFromAddrPort(addr))
			if err != nil && !errors.Is(err, syscall.EADDRNOTAVAIL) {
				log.Printf("remote syslog listener: %v", err)
				return
			}
		}
	}
	defer conn.Close()
	stop := context.AfterFunc(ctx, func() { conn.Close() })
	defer stop()
	r.mu.Lock()
	r.conn = conn
	r.mu.Unlock()
	defer func() {
		r.mu.Lock()
		defer r.mu.Unlock()
		r.conn = nil
		if r.archive != nil {
			r.archive.flush(time.Now())
		}
	}()
	var buf [maxDatagram + 1]byte
	for ctx.Err() == nil {
		r.mu.Lock()
		var deadline time.Time
		if a := r.archive; a != nil {
			now := time.Now()
			if !now.Before(a.deadline) {
				a.flush(now)
			}
			deadline = a.deadline
		}
		conn.SetReadDeadline(deadline)
		r.mu.Unlock()
		n, from, err := conn.ReadFromUDPAddrPort(buf[:])
		if err != nil {
			if ctx.Err() != nil {
				return
			}
			if ne, ok := err.(net.Error); ok && ne.Timeout() {
				continue
			}
			log.Printf("remote syslog read: %v", err)
			return
		}
		r.receive(from.Addr(), buf[:n], time.Now())
	}
}

func (r *Receiver) receive(from netip.Addr, p []byte, now time.Time) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if len(p) > maxDatagram || (len(r.sources) > 0 && !r.sources[from]) {
		return
	}
	pri, message, ok := Parse(p)
	if !ok {
		return
	}
	rec := Record{
		Received: now.UTC().Format(time.RFC3339Nano),
		Source:   from.String(),
		Message:  message,
	}
	r.history[r.next] = rec
	r.next = (r.next + 1) % historySize
	if r.archive != nil {
		r.archive.add(rec, pri%8 <= 2)
	}
}

// Tail returns a snapshot of recent records, newest first.
type Tail func() []Record

// MCPTail gives the MCP server read-only access to live records when enabled.
// It cannot read persisted data or change the receiver configuration.
func (r *Receiver) MCPTail() Tail {
	if r == nil {
		return nil
	}
	r.mu.Lock()
	defer r.mu.Unlock()
	if !r.exposeToMCP {
		return nil
	}
	return func() []Record { return r.recent(true) }
}

func (r *Receiver) recent(forMCP bool) []Record {
	r.mu.Lock()
	defer r.mu.Unlock()
	if forMCP && !r.exposeToMCP {
		return nil
	}
	records := make([]Record, 0, historySize)
	for i := range historySize {
		rec := r.history[(r.next+historySize-1-i)%historySize]
		if rec.Message == "" {
			break
		}
		records = append(records, rec)
	}
	return records
}

// Parse checks the priority shared by RFC 3164 and RFC 5424 and preserves
// the full message, including structured data, without trusting the sender's clock.
// The caller is responsible for bounding the datagram before parsing.
func Parse(p []byte) (priority int, message string, ok bool) {
	if len(p) < 4 || p[0] != '<' {
		return 0, "", false
	}
	end := bytes.IndexByte(p, '>')
	if end < 2 || end > 4 {
		return 0, "", false
	}
	pri, err := strconv.ParseUint(string(p[1:end]), 10, 8)
	if err != nil || pri > 191 {
		return 0, "", false
	}
	p = bytes.TrimRight(p, "\r\n\x00")
	if len(p) <= end+1 {
		return 0, "", false
	}
	return int(pri), strings.ToValidUTF8(string(p), "\uFFFD"), true
}
