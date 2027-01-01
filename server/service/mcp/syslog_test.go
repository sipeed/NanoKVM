package mcpservice

import (
	"context"
	"encoding/json"
	"net"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"NanoKVM-Server/config"
	"NanoKVM-Server/service/syslog"
)

func TestSyslogTool(t *testing.T) {
	tail := func() []syslog.Record {
		return []syslog.Record{
			{Source: "10.0.0.1", Message: "error: other host"},
			{Source: "10.0.0.2", Message: "startup"},
			{Source: "10.0.0.2", Message: "ERROR: newest"},
			{Source: "10.0.0.2", Message: "error: older"},
		}
	}
	handler := newMCPHandler(nil, nil, nil, nil, &syslogReader{recent: tail})
	request := func(body string) string {
		t.Helper()
		req := httptest.NewRequest(http.MethodPost, "/api/mcp", strings.NewReader(body))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("Accept", "application/json, text/event-stream")
		recorder := httptest.NewRecorder()
		handler.ServeHTTP(recorder, req)
		if recorder.Code != http.StatusOK {
			t.Fatalf("status=%d body=%s", recorder.Code, recorder.Body.String())
		}
		return recorder.Body.String()
	}
	tools := request(`{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}`)
	if !strings.Contains(tools, `"name":"cube_syslog_tail"`) || !strings.Contains(tools, `"readOnlyHint":true`) {
		t.Fatalf("missing read-only tool: %s", tools)
	}
	call := func(args string) string {
		return request(`{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"cube_syslog_tail","arguments":` + args + `}}`)
	}
	got := call(`{"source":"10.0.0.2","contains":"error","limit":1}`)
	if !strings.Contains(got, "ERROR: newest") || strings.Contains(got, "other host") || strings.Contains(got, "startup") || strings.Contains(got, "older") {
		t.Fatalf("unexpected results: %s", got)
	}
	for _, args := range []string{`{"limit":0}`, `{"limit":51}`, `{"path":"test"}`} {
		got := call(args)
		if !strings.Contains(got, `"error":`) && !strings.Contains(got, `"isError":true`) {
			t.Fatalf("accepted %s: %s", args, got)
		}
	}
}

func TestSyslogToolLimitsResultSize(t *testing.T) {
	tail := func() []syslog.Record {
		records := make([]syslog.Record, 50)
		for i := range records {
			records[i].Message = strings.Repeat("x", 4096)
		}
		return records
	}
	_, got, err := syslogHandler(&syslogReader{recent: tail})(t.Context(), nil, syslogParams{})
	if err != nil || len(got.Records) != 7 {
		t.Fatalf("got %d records, err=%v", len(got.Records), err)
	}
}

func TestCachedSyslogToolRevocation(t *testing.T) {
	reserved, err := net.ListenUDP("udp4", &net.UDPAddr{IP: net.IPv4(127, 0, 0, 1)})
	if err != nil {
		t.Fatal(err)
	}
	addr := reserved.LocalAddr().String()
	reserved.Close()
	logs := syslog.NewService(config.RemoteSyslog{Enabled: true, Listen: addr, Sources: []string{"127.0.0.1"}, ExposeToMCP: true})
	defer logs.Close()
	built := 0
	handler := withSyslog(logs, func(tail *syslogReader) http.Handler {
		built++
		return newMCPHandler(nil, nil, nil, nil, tail)
	})
	hasTool := func() bool {
		req := httptest.NewRequest(http.MethodPost, "/api/mcp", strings.NewReader(`{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}`))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("Accept", "application/json, text/event-stream")
		w := httptest.NewRecorder()
		handler.ServeHTTP(w, req)
		if w.Code != http.StatusOK || !strings.Contains(w.Body.String(), screenshotToolName) {
			t.Fatal("missing native MCP tools")
		}
		return strings.Contains(w.Body.String(), "cube_syslog_tail")
	}
	if !hasTool() || !hasTool() {
		t.Fatal("missing syslog tool")
	}
	logs.Close()
	if hasTool() || built != 2 {
		t.Fatal("expected cached handler without syslog after revocation")
	}
}

func TestArchiveTool(t *testing.T) {
	var calls int
	logs := &syslogReader{
		recent: func() []syslog.Record { t.Fatal("archive request reached live history"); return nil },
		archive: func(ctx context.Context, q syslog.Query) (syslog.Page, error) {
			calls++
			if q != (syslog.Query{Cursor: "page2", Source: "10.0.0.2", Contains: "disk", Limit: 3}) {
				t.Fatalf("bad query %+v", q)
			}
			return syslog.Page{Records: []syslog.Record{}, NextCursor: "page3", Incomplete: true}, nil
		},
	}
	h := newMCPHandler(nil, nil, nil, nil, logs)
	invoke := func(args string) string {
		t.Helper()
		r := httptest.NewRequest("POST", "/api/mcp", strings.NewReader(`{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"cube_syslog_tail","arguments":`+args+`}}`))
		r.Header.Set("Content-Type", "application/json")
		r.Header.Set("Accept", "application/json, text/event-stream")
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		return w.Body.String()
	}
	got := invoke(`{"archive":true,"source":"10.0.0.2","contains":"disk","limit":3,"cursor":"page2"}`)
	var reply struct {
		Result struct{ StructuredContent syslog.Page }
	}
	if json.Unmarshal([]byte(got), &reply) != nil {
		t.Fatal("invalid reply")
	}
	data := reply.Result.StructuredContent
	if data.NextCursor != "page3" || !data.Incomplete || data.Records == nil {
		t.Fatalf("bad page: %s", got)
	}
	for _, args := range []string{`{"cursor":"page2"}`, `{"archive":"true"}`, `{"archive":true,"path":"foo"}`, `{"archive":true,"cursor":"` + strings.Repeat("x", 129) + `"}`} {
		got := invoke(args)
		if !strings.Contains(got, `"isError":true`) && !strings.Contains(got, `"error":`) {
			t.Fatalf("accepted %s", args)
		}
	}
	if calls != 1 {
		t.Fatalf("archive called %d times", calls)
	}
}
