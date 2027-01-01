package syslog

import (
	"encoding/json"
	"errors"
	"net"
	"net/http/httptest"
	"net/netip"
	"strings"
	"sync"
	"testing"
	"time"

	"NanoKVM-Server/config"
	"github.com/gin-gonic/gin"
)

func loopback(t *testing.T) *net.UDPConn {
	t.Helper()
	c, err := net.ListenUDP("udp4", &net.UDPAddr{IP: net.IPv4(127, 0, 0, 1)})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { c.Close() })
	return c
}

func localConfig(t *testing.T) config.RemoteSyslog {
	c := loopback(t)
	defer c.Close()
	return config.RemoteSyslog{Enabled: true, Listen: c.LocalAddr().String(), Sources: []string{"127.0.0.1"}}
}

func TestLiveSettings(t *testing.T) {
	cfg := localConfig(t)
	s := NewService(config.RemoteSyslog{})
	defer s.Close()
	var saves int
	s.save = func(config.RemoteSyslog) error { saves++; return nil }
	if err := s.apply(cfg); err != nil {
		t.Fatal(err)
	}
	first := s.receiver
	addr := netip.MustParseAddr("127.0.0.1")
	first.receive(addr, []byte("<13>test"), time.Now())
	if len(s.records(false)) != 1 || s.MCPEnabled() || len(s.MCPRecords()) != 0 {
		t.Fatal("admin-only live history expected")
	}
	if err := s.apply(cfg); err != nil || saves != 1 {
		t.Fatal("unchanged settings rewrote configuration")
	}

	cfg.ExposeToMCP = true
	if err := s.apply(cfg); err != nil || s.receiver != first || !s.MCPEnabled() || len(s.MCPRecords()) != 1 {
		t.Fatal("MCP toggle interrupted reception")
	}
	tail := first.MCPTail()
	cfg.ExposeToMCP = false
	if err := s.apply(cfg); err != nil || s.MCPEnabled() || len(tail()) != 0 || len(s.records(false)) != 1 {
		t.Fatal("MCP revocation failed")
	}

	busy := loopback(t)
	next := cfg
	next.Listen = busy.LocalAddr().String()
	if err := s.apply(next); err == nil || s.receiver != first || saves != 3 {
		t.Fatal("bind failure changed active settings")
	}
	busy.Close()
	s.save = func(config.RemoteSyslog) error { return errors.New("test write failure") }
	if err := s.apply(next); err == nil || s.receiver != first || len(s.records(false)) != 1 {
		t.Fatal("save failure replaced receiver")
	}
	s.save = func(config.RemoteSyslog) error { return nil }
	if err := s.apply(next); err != nil || s.receiver == first || len(s.records(false)) != 0 {
		t.Fatal("failed to rebind after rollback")
	}
	next.Enabled = false
	if err := s.apply(next); err != nil || s.receiver != nil || len(s.records(false)) != 0 {
		t.Fatal("failed to disable")
	}
}

func TestConcurrentChanges(t *testing.T) {
	cfg := localConfig(t)
	s := NewService(cfg)
	defer s.Close()
	s.save = func(config.RemoteSyslog) error { return nil }
	var wg sync.WaitGroup
	wg.Go(func() {
		for range 100 {
			s.records(false)
			s.MCPEnabled()
			s.MCPRecords()
		}
	})
	from := netip.MustParseAddr("127.0.0.1")
	receiver := s.receiver
	wg.Go(func() {
		for range 100 {
			receiver.receive(from, []byte("<13>sample"), time.Now())
		}
	})
	for range 100 {
		cfg.ExposeToMCP = !cfg.ExposeToMCP
		if err := s.apply(cfg); err != nil {
			t.Fatal(err)
		}
	}
	wg.Wait()
	cfg.Sources = []string{"127.0.0.2"}
	if err := s.apply(cfg); err != nil || len(s.records(false)) != 0 {
		t.Fatal("history retained after changing senders")
	}
}

func TestSettingsAPI(t *testing.T) {
	s := NewService(config.RemoteSyslog{})
	defer s.Close()
	s.save = func(config.RemoteSyslog) error { return nil }
	request := func(handler gin.HandlerFunc, body string, ok bool) string {
		t.Helper()
		w := httptest.NewRecorder()
		c, _ := gin.CreateTestContext(w)
		method := "GET"
		if body != "" {
			method = "POST"
		}
		c.Request = httptest.NewRequest(method, "/", strings.NewReader(body))
		c.Request.Header.Set("Content-Type", "application/json")
		handler(c)
		var rsp struct {
			Code int
			Data json.RawMessage
		}
		if w.Header().Get("Cache-Control") != "no-store" || json.Unmarshal(w.Body.Bytes(), &rsp) != nil || (rsp.Code == 0) != ok {
			t.Fatalf("unexpected response %s", w.Body)
		}
		return string(rsp.Data)
	}
	if !strings.Contains(request(s.GetConfig, "", true), `"sources":[]`) || request(s.GetLogs, "", true) != `{"records":[]}` {
		t.Fatal("bad defaults")
	}
	request(s.SetConfig, `{}`, false)
	request(s.SetConfig, `{"enabled":true,"listen":"0.0.0.0:514","sources":["10.0.0.1"]}`, false)
	body, _ := json.Marshal(localConfig(t))
	if got := request(s.SetConfig, string(body), true); got != string(body) || request(s.GetConfig, "", true) != got {
		t.Fatal("configuration did not round-trip")
	}
	for _, line := range []string{"<13>first", "<13>second"} {
		s.receiver.receive(netip.MustParseAddr("127.0.0.1"), []byte(line), time.Now())
	}
	data := request(s.GetLogs, "", true)
	if strings.Index(data, "second") < 0 || strings.Index(data, "first") < strings.Index(data, "second") {
		t.Fatal("wrong live history order")
	}
}
