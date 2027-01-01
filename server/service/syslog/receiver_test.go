package syslog

import (
	"fmt"
	"net"
	"net/netip"
	"strings"
	"testing"
	"time"

	"NanoKVM-Server/config"
)

func TestDisabledAndInvalidConfiguration(t *testing.T) {
	r, err := Start(config.RemoteSyslog{ExposeToMCP: true})
	if err != nil || r != nil || r.MCPTail() != nil {
		t.Fatal("disabled receiver should have no listener or MCP access")
	}
	r.Close()
	if r, err := Start(config.RemoteSyslog{Enabled: true, Listen: "127.0.0.1:5514", Sources: []string{"10.0.0.1"}}); err == nil {
		r.Close()
		t.Fatal("listener started with no output configured")
	}
	for _, cfg := range []config.RemoteSyslog{
		{Listen: "0.0.0.0:514", Sources: []string{"10.0.0.1"}},
		{Listen: "127.0.0.1:0", Sources: []string{"10.0.0.1"}},
		{Listen: "127.0.0.1:514"},
		{Listen: "127.0.0.1:514", Sources: []string{"10.0.0.1", "::1"}},
		{Listen: "127.0.0.1:514", Sources: []string{"10.0.0.0/24"}},
		{Listen: "127.0.0.1:514", Sources: []string{"0.0.0.0"}},
	} {
		cfg.Enabled = true
		cfg.ExposeToMCP = true
		r, err := Start(cfg)
		if err == nil {
			r.Close()
			t.Fatalf("accepted invalid configuration %+v", cfg)
		}
	}
}

func TestMixedSyslogDatagrams(t *testing.T) {
	// Reserve a free loopback port for a real listener.
	conn, err := net.ListenUDP("udp4", &net.UDPAddr{IP: net.IPv4(127, 0, 0, 1)})
	if err != nil {
		t.Fatal(err)
	}
	addr := conn.LocalAddr().(*net.UDPAddr)
	conn.Close()
	r, err := Start(config.RemoteSyslog{
		Enabled: true, Listen: addr.String(), Sources: []string{"10.0.0.1", "127.0.0.1"}, ExposeToMCP: true,
	})
	if err != nil {
		t.Fatal(err)
	}
	defer r.Close()
	if r.archive != nil || r.MCPTail() == nil {
		t.Fatal("expected in-memory records only")
	}
	sender, err := net.DialUDP("udp4", nil, addr)
	if err != nil {
		t.Fatal(err)
	}
	defer sender.Close()
	const legacy = "<34>Oct 11 22:14:15 host app[123]: first"
	const modern = `<165>1 2026-01-01T00:00:01Z host app 123 ID47 [example@32473 id="1"] second`
	for _, msg := range []string{legacy + "\n", modern} {
		if _, err := sender.Write([]byte(msg)); err != nil {
			t.Fatal(err)
		}
	}
	tail := r.MCPTail()
	until := time.Now().Add(2 * time.Second)
	for len(tail()) < 2 && time.Now().Before(until) {
		time.Sleep(time.Millisecond)
	}
	got := tail()
	if len(got) != 2 || got[0].Message != modern || got[1].Message != legacy || got[0].Source != "127.0.0.1" {
		t.Fatalf("unexpected records: %+v", got)
	}
	if _, err := time.Parse(time.RFC3339Nano, got[0].Received); err != nil {
		t.Fatal(err)
	}
}

func TestSourceFilterAndBoundedHistory(t *testing.T) {
	a := netip.MustParseAddr("10.0.0.1")
	b := netip.MustParseAddr("10.0.0.2")
	r := &Receiver{sources: map[netip.Addr]bool{a: true, b: true}}
	if r.MCPTail() != nil {
		t.Fatal("MCP access must be opt-in")
	}
	r.exposeToMCP = true
	now := time.Now()
	r.receive(netip.MustParseAddr("10.0.0.3"), []byte("<34>unlisted"), now)
	for _, p := range []string{"", "plain text", "<>", "<192>bad", "<x>bad", "<1234>bad", "<3>\r\n", "<5>\x00", "<0>" + strings.Repeat("x", maxDatagram)} {
		r.receive(a, []byte(p), now)
	}
	if got := r.recent(); len(got) != 0 {
		t.Fatalf("unexpected records: %+v", got)
	}
	for i := range historySize {
		r.receive(a, []byte(fmt.Sprintf("<191>%d", i)), now)
	}
	r.receive(b, []byte("<0>last"), now)
	got := r.recent()
	if len(got) != historySize || got[0].Source != b.String() || got[historySize-1].Message != "<191>1" {
		t.Fatalf("bad ring order or sender: %+v", got)
	}
	got[0].Message = "changed"
	if r.recent()[0].Message != "<0>last" {
		t.Fatal("a caller modified receiver history")
	}
}
