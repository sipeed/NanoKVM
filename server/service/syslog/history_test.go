package syslog

import (
	"context"
	"encoding/json"
	"net"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"NanoKVM-Server/config"
	"github.com/gin-gonic/gin"
)

func TestSavedLogsAPI(t *testing.T) {
	a := testArchive(t)
	a.add(Record{Source: "10.0.0.2", Message: "<13>saved"}, false)
	a.flush(time.Now())
	s := NewService(localConfig(t))
	defer s.Close()
	s.readPage = func(ctx context.Context, _ string, q Query) (Page, error) {
		return readArchive(ctx, a.dir, q)
	}
	if p, err := s.MCPArchive(t.Context(), Query{Limit: 1}); err == nil || len(p.Records) != 0 {
		t.Fatal("MCP read an admin-only archive")
	}
	get := func(query string, ok bool) Page {
		t.Helper()
		w := httptest.NewRecorder()
		c, _ := gin.CreateTestContext(w)
		c.Request = httptest.NewRequest("GET", "/api/syslog/logs?"+query, nil)
		s.GetLogs(c)
		var rsp struct {
			Code int
			Data Page
		}
		if w.Header().Get("Cache-Control") != "no-store" || json.Unmarshal(w.Body.Bytes(), &rsp) != nil || (rsp.Code == 0) != ok {
			t.Fatalf("query %q returned %s", query, w.Body)
		}
		return rsp.Data
	}
	p := get("archive=true&source=10.0.0.2&contains=SAVED", true)
	if len(p.Records) != 1 || p.Records[0].Message != "<13>saved" || len(get("", true).Records) != 0 {
		t.Fatal("expected saved record only in archive mode")
	}
	for _, query := range []string{
		"archive=bad", "cursor=bad", "archive=true&cursor=bad",
		"archive=true&limit=abc", "archive=true&limit=51",
		"archive=true&contains=" + strings.Repeat("a", 81),
	} {
		get(query, false)
	}
}

func TestArchiveReadDuringRevocation(t *testing.T) {
	cfg := localConfig(t)
	cfg.ExposeToMCP = true
	s := NewService(cfg)
	defer s.Close()
	s.save = func(config.RemoteSyslog) error { return nil }
	started, release := make(chan struct{}), make(chan struct{})
	s.readPage = func(ctx context.Context, _ string, q Query) (Page, error) {
		select {
		case <-started:
			return Page{}, nil
		default:
			close(started)
		}
		select {
		case <-release:
			return Page{Records: []Record{{Message: "private"}}}, nil
		case <-ctx.Done():
			return Page{}, ctx.Err()
		}
	}
	done := make(chan bool, 1)
	go func() {
		p, err := s.MCPArchive(t.Context(), Query{Limit: 1})
		done <- err != nil && err.Error() == "archive access disabled" && len(p.Records) == 0
	}()
	select {
	case <-started:
	case <-time.After(2 * time.Second):
		t.Fatal("archive read did not start")
	}
	if _, err := s.saved(t.Context(), Query{Limit: 1}, false); err == nil {
		t.Fatal("admin scan ran alongside MCP scan")
	}
	addr := net.UDPAddrFromAddrPort(s.receiver.addr)
	if _, err := loopback(t).WriteToUDP([]byte("<13>live"), addr); err != nil {
		t.Fatal(err)
	}
	for deadline := time.Now().Add(2 * time.Second); len(s.MCPRecords()) == 0; {
		if time.Now().After(deadline) {
			t.Fatal("archive read blocked live reception")
		}
		time.Sleep(time.Millisecond)
	}
	cfg.ExposeToMCP = false
	if err := s.apply(cfg); err != nil {
		t.Fatal(err)
	}
	close(release)
	if !<-done {
		t.Fatal("MCP returned saved messages after revocation")
	}
}
