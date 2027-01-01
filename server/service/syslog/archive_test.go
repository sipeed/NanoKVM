package syslog

import (
	"compress/gzip"
	"encoding/json"
	"errors"
	"io"
	"net/netip"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func TestArchiveBatchesAndUrgentFlush(t *testing.T) {
	now := time.Date(2026, 1, 1, 12, 0, 0, 0, time.UTC)
	addr := netip.MustParseAddr("10.0.0.1")
	a := &archive{dir: filepath.Join(t.TempDir(), "logs")}
	r := &Receiver{sources: map[netip.Addr]bool{addr: true}, archive: a}
	a.flush(now)
	r.receive(addr, []byte("<13>normal\nrecord"), now)
	if len(r.recent(false)) != 1 || r.MCPTail() != nil {
		t.Fatal("admin history must be independent of MCP exposure")
	}
	if a.current != "" || !a.deadline.Equal(now.Add(flushInterval)) {
		t.Fatal("normal message should remain in memory")
	}
	r.receive(addr, []byte("<34>critical"), now)
	if a.deadline.After(now) {
		t.Fatal("critical message did not advance flush")
	}
	a.flush(now)
	name := a.current
	r.receive(addr, []byte("<0>emergency"), now)
	if !a.deadline.Equal(now.Add(minInterval)) {
		t.Fatal("urgent messages must respect minimum interval")
	}
	a.flush(a.deadline)
	if a.failed || name == "" || a.current != name {
		t.Fatal("expected two batches in the same file")
	}
	f, err := os.Open(filepath.Join(a.dir, name))
	if err != nil {
		t.Fatal(err)
	}
	defer f.Close()
	if st, err := f.Stat(); err != nil || st.Mode().Perm() != 0600 {
		t.Fatalf("expected a private file: %v %v", st, err)
	}
	z, err := gzip.NewReader(f)
	if err != nil {
		t.Fatal(err)
	}
	defer z.Close()
	dec := json.NewDecoder(z)
	for _, want := range []string{"<13>normal\nrecord", "<34>critical", "<0>emergency"} {
		var got Record
		if err := dec.Decode(&got); err != nil || got.Source != addr.String() || got.Message != want {
			t.Fatalf("got %+v, err=%v, want %q", got, err, want)
		}
	}
	if err := dec.Decode(new(Record)); err != io.EOF {
		t.Fatalf("end of archive: %v", err)
	}
	a.add(Record{Message: "<13>tomorrow"}, false)
	a.flush(now.Add(24 * time.Hour))
	if a.failed || a.current == name {
		t.Fatal("archive did not rotate at UTC midnight")
	}
	a.flush(now.Add(retention))
	if _, err := os.Stat(filepath.Join(a.dir, name)); !errors.Is(err, os.ErrNotExist) {
		t.Fatalf("expired archive still exists: %v", err)
	}
}

func TestArchiveBoundsAndIsolation(t *testing.T) {
	a := &archive{dir: filepath.Join(t.TempDir(), "logs")}
	now := time.Now().UTC()
	a.flush(now)
	rec := Record{Message: strings.Repeat("x", maxDatagram)}
	for range 1000 {
		a.add(rec, false)
	}
	if a.deadline.After(now) || a.pending.Len() < maxBatch || a.pending.Len() > maxBatch+2*maxDatagram {
		t.Fatalf("unexpected batch size or flush time: %d, %v", a.pending.Len(), a.deadline)
	}
	unrelated := filepath.Join(a.dir, "other.jsonl.gz")
	if err := os.WriteFile(unrelated, []byte("keep"), 0600); err != nil {
		t.Fatal(err)
	}
	link := filepath.Join(a.dir, now.Add(-2*retention).Format(segmentName))
	if err := os.Symlink(unrelated, link); err != nil {
		t.Fatal(err)
	}
	oldest := filepath.Join(a.dir, now.Add(-time.Hour).Format(segmentName))
	if err := os.WriteFile(oldest, nil, 0600); err != nil {
		t.Fatal(err)
	}
	if err := os.Truncate(oldest, maxArchive); err != nil {
		t.Fatal(err)
	}
	a.flush(now)
	if _, err := os.Stat(oldest); !errors.Is(err, os.ErrNotExist) || a.failed {
		t.Fatalf("size rotation failed: %v", err)
	}
	if data, err := os.ReadFile(link); err != nil || string(data) != "keep" {
		t.Fatal("pruning touched unrelated files")
	}
	symlink := filepath.Join(t.TempDir(), "logs")
	if err := os.Symlink(a.dir, symlink); err != nil {
		t.Fatal(err)
	}
	a.dir = symlink
	if a.append(now, []byte("bad")) == nil {
		t.Fatal("wrote through a directory symlink")
	}
}
