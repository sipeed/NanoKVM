package syslog

import (
	"bytes"
	"compress/gzip"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"
	"time"
)

func testArchive(t testing.TB) *archive {
	t.Helper()
	dir := filepath.Join(t.TempDir(), "syslog")
	if err := os.Mkdir(dir, 0700); err != nil {
		t.Fatal(err)
	}
	return &archive{dir: dir}
}

func archivePages(t *testing.T, dir string, q Query) []string {
	t.Helper()
	var got []string
	for pages := 0; pages < 100; pages++ {
		p, err := readArchive(t.Context(), dir, q)
		if err != nil || p.Incomplete {
			t.Fatalf("read error %v incomplete %v", err, p.Incomplete)
		}
		encoded, err := json.Marshal(p)
		if err != nil || len(encoded) > 32<<10 || len(p.Records) > q.Limit || p.Records == nil {
			t.Fatalf("invalid page of %d bytes, %d records", len(encoded), len(p.Records))
		}
		for _, rec := range p.Records {
			got = append(got, rec.Message)
		}
		if p.NextCursor == "" {
			return got
		}
		if p.NextCursor == q.Cursor {
			t.Fatal("cursor did not advance")
		}
		q.Cursor = p.NextCursor
	}
	t.Fatal("too many pages")
	return nil
}

func TestArchiveReadPaging(t *testing.T) {
	a := testArchive(t)
	now := time.Now().UTC()
	for i := 0; i < 3; i++ {
		for j := 0; j < 2; j++ {
			a.add(Record{Source: "10.0.0.20", Message: fmt.Sprintf("Service %d", 2*i+j)}, false)
		}
		a.flush(now.AddDate(0, 0, -2+i/2))
	}
	if a.failed {
		t.Fatal("write failed")
	}
	first, err := readArchive(t.Context(), a.dir, Query{Limit: 1})
	if err != nil || len(first.Records) != 1 || first.Records[0].Message != "Service 5" || first.NextCursor == "" {
		t.Fatalf("first page: %+v %v", first, err)
	}
	// Append to the same segment and rotate before asking for the next page.
	a.add(Record{Source: "10.0.0.2", Message: "SERVICE 6"}, false)
	a.flush(now.AddDate(0, 0, -1))
	a.add(Record{Source: "10.0.0.20", Message: "Other"}, false)
	a.flush(now)
	want := []string{"Service 4", "Service 3", "Service 2", "Service 1", "Service 0"}
	if got := archivePages(t, a.dir, Query{Limit: 2, Cursor: first.NextCursor}); !slices.Equal(got, want) {
		t.Fatalf("after append: %v", got)
	}
	got := archivePages(t, a.dir, Query{Limit: 2, Source: "10.0.0.2", Contains: "service"})
	if !slices.Equal(got, []string{"SERVICE 6"}) {
		t.Fatalf("sender and message: %v", got)
	}
}

func TestArchiveReadLimits(t *testing.T) {
	a := testArchive(t)
	now := time.Now().UTC()
	var want []string
	for i := 0; i < 14; i++ {
		msg := fmt.Sprint(i) + strings.Repeat("<", maxDatagram-2)
		a.add(Record{Message: msg}, false)
		want = append(want, msg)
		if i == 8 {
			a.flush(now)
		}
	}
	a.flush(now)
	slices.Reverse(want)
	got := archivePages(t, a.dir, Query{Limit: 50})
	if !slices.Equal(got, want) {
		t.Fatalf("page budget lost records, got %d", len(got))
	}
	for i := 0; i < 35; i++ {
		a.add(Record{Message: "unrelated"}, false)
		a.flush(now)
	}
	q := Query{Limit: 50, Contains: "<"}
	p, err := readArchive(t.Context(), a.dir, q)
	if err != nil || len(p.Records) != 0 || p.NextCursor == "" {
		t.Fatalf("sparse query did not yield: %+v %v", p, err)
	}
	if got := archivePages(t, a.dir, q); !slices.Equal(got, want) {
		t.Fatal("sparse query lost records")
	}
}

func TestArchiveReadCorruption(t *testing.T) {
	a := testArchive(t)
	now := time.Now().UTC()
	a.add(Record{Message: "old"}, false)
	a.flush(now)
	member := func(raw string) []byte {
		var b bytes.Buffer
		z := gzip.NewWriter(&b)
		z.Write([]byte(raw))
		z.Close()
		return b.Bytes()
	}
	invalid := member("{\"message\":\"bad checksum\"}\n")
	invalid[len(invalid)-6] ^= 1
	for _, part := range [][]byte{
		invalid, member(strings.Repeat("x", maxMember+1)),
		member("invalid json\n{\"message\":\"new\"}\n"), member("broken")[:13],
	} {
		if err := a.append(now, part); err != nil {
			t.Fatal(err)
		}
	}
	p, err := readArchive(t.Context(), a.dir, Query{Limit: 10})
	if err != nil || !p.Incomplete || len(p.Records) != 2 || p.Records[0].Message != "new" || p.Records[1].Message != "old" {
		t.Fatalf("corrupt or missing records: %+v %v", p, err)
	}
}

func TestArchiveReadBoundedDamage(t *testing.T) {
	a := testArchive(t)
	now := time.Now().UTC()
	a.add(Record{Message: "good"}, false)
	a.flush(now)
	// A corrupt tail full of apparent gzip headers must yield to the next page.
	if err := a.append(now, bytes.Repeat([]byte{0x1f, 0x8b, 8, 0, 0, 0, 0, 0}, 35)); err != nil {
		t.Fatal(err)
	}
	big := filepath.Join(a.dir, now.Add(time.Second).Format(segmentName))
	if err := os.WriteFile(big, make([]byte, maxSegment+1), 0600); err != nil {
		t.Fatal(err)
	}
	p, err := readArchive(t.Context(), a.dir, Query{Limit: 50})
	if err != nil || !p.Incomplete || len(p.Records) != 0 || p.NextCursor == "" {
		t.Fatalf("unbounded damaged archive read: %+v %v", p, err)
	}
	q := Query{Limit: 50, Cursor: p.NextCursor}
	p, err = readArchive(t.Context(), a.dir, q)
	if err != nil || !p.Incomplete || len(p.Records) != 1 || p.Records[0].Message != "good" || p.NextCursor != "" {
		t.Fatalf("lost good record: %+v %v", p, err)
	}
	if err := os.Remove(filepath.Join(a.dir, a.current)); err != nil {
		t.Fatal(err)
	}
	p, err = readArchive(t.Context(), a.dir, q)
	if err != nil || !p.Incomplete || len(p.Records) != 0 || p.NextCursor != "" {
		t.Fatalf("cursor into deleted segment: %+v %v", p, err)
	}
}

func TestArchiveReadIsolation(t *testing.T) {
	a := testArchive(t)
	now := time.Now().UTC()
	a.add(Record{Message: "private"}, false)
	a.flush(now)
	file := filepath.Join(a.dir, a.current)
	for i, name := range []string{"wrong.jsonl.gz", now.Add(-retention).Format(segmentName)} {
		b, err := os.ReadFile(file)
		if err != nil {
			t.Fatal(err)
		}
		if err = os.WriteFile(filepath.Join(a.dir, name), b, 0600); err != nil {
			t.Fatal(i, err)
		}
	}
	target := filepath.Join(t.TempDir(), "other")
	if err := os.Rename(file, target); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink(target, file); err != nil {
		t.Fatal(err)
	}
	if got := archivePages(t, a.dir, Query{Limit: 50}); len(got) != 0 {
		t.Fatal("read foreign file")
	}
	linked := filepath.Join(t.TempDir(), "linked")
	if err := os.Symlink(a.dir, linked); err != nil {
		t.Fatal(err)
	}
	if _, err := readArchive(t.Context(), linked, Query{Limit: 1}); err == nil {
		t.Fatal("followed directory symlink")
	}
	if err := os.Chmod(a.dir, 0755); err != nil {
		t.Fatal(err)
	}
	if _, err := readArchive(t.Context(), a.dir, Query{Limit: 1}); err == nil {
		t.Fatal("read public directory")
	}
}

func TestArchiveReadInvalid(t *testing.T) {
	a := testArchive(t)
	for _, cursor := range []string{"../etc/passwd", strings.Repeat("a", 22), "!", position{1, maxSegment + 1, 0}.token(), position{1, 0, 1}.token()} {
		if _, err := readArchive(t.Context(), a.dir, Query{Limit: 1, Cursor: cursor}); !errors.Is(err, ErrInvalidCursor) {
			t.Fatalf("accepted cursor %q", cursor)
		}
	}
	ctx, cancel := context.WithCancel(t.Context())
	cancel()
	if _, err := readArchive(ctx, a.dir, Query{Limit: 1}); !errors.Is(err, context.Canceled) {
		t.Fatal("ignored cancellation")
	}
}

func BenchmarkArchiveRead(b *testing.B) {
	a := testArchive(b)
	for i := 0; i < 5; i++ {
		for j := 0; j < 1400; j++ {
			a.add(Record{Message: strings.Repeat("x", 128)}, false)
		}
		a.flush(time.Now().UTC())
	}
	for _, q := range []Query{{Limit: 50}, {Limit: 50, Contains: "missing"}} {
		b.Run("contains="+q.Contains, func(b *testing.B) {
			b.ReportAllocs()
			for b.Loop() {
				if _, err := readArchive(b.Context(), a.dir, q); err != nil {
					b.Fatal(err)
				}
			}
		})
	}
}
