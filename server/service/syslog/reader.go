package syslog

import (
	"bytes"
	"compress/gzip"
	"context"
	"encoding/base64"
	"encoding/binary"
	"encoding/json"
	"errors"
	"io"
	"os"
	"slices"
	"strings"
	"time"

	"golang.org/x/sys/unix"
)

type Query struct {
	Cursor, Source, Contains string
	Limit                    int
}

type Page struct {
	Records    []Record `json:"records"`
	NextCursor string   `json:"nextCursor,omitempty"`
	Incomplete bool     `json:"incomplete,omitempty"`
}

var ErrInvalidCursor = errors.New("invalid archive cursor")

// The writer can exceed maxBatch by one JSON-escaped datagram.
const maxMember = maxBatch + (32 << 10)

// End offsets into an append-only segment and its last unconsumed batch.
// Zero means start at the newest end. No file paths come from the client.
type position struct {
	stamp             int64
	compressed, plain int
}

func (p position) token() string {
	var b [16]byte
	binary.BigEndian.PutUint64(b[:8], uint64(p.stamp))
	binary.BigEndian.PutUint32(b[8:12], uint32(p.compressed))
	binary.BigEndian.PutUint32(b[12:], uint32(p.plain))
	return base64.RawURLEncoding.EncodeToString(b[:])
}

func parsePosition(token string) (position, error) {
	if token == "" {
		return position{}, nil
	}
	if len(token) != 22 {
		return position{}, ErrInvalidCursor
	}
	b, err := base64.RawURLEncoding.Strict().DecodeString(token)
	if err != nil || len(b) != 16 {
		return position{}, ErrInvalidCursor
	}
	p := position{
		stamp:      int64(binary.BigEndian.Uint64(b)),
		compressed: int(binary.BigEndian.Uint32(b[8:])),
		plain:      int(binary.BigEndian.Uint32(b[12:])),
	}
	if p.stamp <= 0 || uint(p.compressed) > maxSegment || uint(p.plain) > maxMember || (p.compressed == 0 && p.plain != 0) {
		return position{}, ErrInvalidCursor
	}
	return p, nil
}

// Limit the work of a sparse search. Even an empty page may have a cursor.
type archiveReader struct {
	query                               Query
	page                                Page
	remaining, members, expanded, lines int
	gzip                                gzip.Reader
	batch                               bytes.Buffer
}

func readArchive(ctx context.Context, dir string, q Query) (Page, error) {
	p, err := parsePosition(q.Cursor)
	if err != nil {
		return Page{}, err
	}
	if q.Limit < 1 || q.Limit > 50 {
		return Page{}, errors.New("invalid archive limit")
	}
	if err := ctx.Err(); err != nil {
		return Page{}, err
	}
	q.Contains = strings.ToLower(q.Contains)
	// Reserve space for the response envelope, cursor and delimiters.
	r := archiveReader{
		query: q, page: Page{Records: []Record{}}, remaining: (32 << 10) - 128,
		members: 32, expanded: 1 << 20, lines: 4096,
	}
	d, err := os.OpenFile(dir, os.O_RDONLY|unix.O_DIRECTORY|unix.O_NOFOLLOW, 0)
	if os.IsNotExist(err) {
		return r.page, nil
	}
	if err != nil {
		return Page{}, err
	}
	defer d.Close()
	if info, e := d.Stat(); e != nil || info.Mode().Perm()&0077 != 0 {
		return Page{}, errors.New("remote syslog requires a private directory")
	}
	entries, err := d.ReadDir(4*maxSegments + 1)
	if err != nil && err != io.EOF {
		return Page{}, err
	}
	if len(entries) > 4*maxSegments {
		return Page{}, errors.New("too many archive entries")
	}
	slices.SortFunc(entries, func(a, b os.DirEntry) int { return strings.Compare(b.Name(), a.Name()) })
	cutoff := time.Now().Add(-retention)
	var data []byte
	files := 4
	for _, entry := range entries {
		name := entry.Name()
		t, err := time.Parse(segmentName, name)
		if err != nil || t.Format(segmentName) != name || !t.After(cutoff) || !entry.Type().IsRegular() || !t.Equal(time.Unix(0, t.UnixNano())) {
			continue
		}
		if p.stamp != 0 && t.UnixNano() > p.stamp {
			continue
		}
		if p.stamp != t.UnixNano() {
			if p.stamp != 0 {
				r.page.Incomplete = true
			}
			p = position{stamp: t.UnixNano()}
		}
		if files == 0 || r.full() {
			r.page.NextCursor = p.token()
			return r.page, nil
		}
		files--
		data, err = readSegment(d, name, p.compressed, data)
		if err != nil {
			r.page.Incomplete = true
		} else if err = r.scan(ctx, data, p); err != nil {
			return Page{}, err
		}
		if r.page.NextCursor != "" {
			return r.page, nil
		}
		p = position{}
	}
	if p.stamp != 0 {
		r.page.Incomplete = true
	}
	return r.page, nil
}

func readSegment(dir *os.File, name string, end int, buf []byte) ([]byte, error) {
	fd, err := unix.Openat(int(dir.Fd()), name, unix.O_RDONLY|unix.O_NOFOLLOW|unix.O_NONBLOCK|unix.O_CLOEXEC, 0)
	if err != nil {
		return buf, err
	}
	f := os.NewFile(uintptr(fd), name)
	defer f.Close()
	st, err := f.Stat()
	if err != nil || !st.Mode().IsRegular() || st.Size() <= 0 || st.Size() > maxSegment || int64(end) > st.Size() {
		return buf, errors.New("invalid archive segment")
	}
	if end == 0 {
		end = int(st.Size())
	}
	if cap(buf) < end {
		buf = make([]byte, end)
	}
	_, err = io.ReadFull(f, buf[:end])
	return buf[:end], err
}

func (r *archiveReader) full() bool {
	return len(r.page.Records) >= r.query.Limit || r.lines == 0 || r.members == 0 || r.expanded <= 0
}

// Each flush emits a separate gzip member with no flags or timestamp.
// Read backwards one batch at a time, checking its CRC before using any rows.
func (r *archiveReader) scan(ctx context.Context, data []byte, p position) error {
	header := []byte{0x1f, 0x8b, 8, 0, 0, 0, 0, 0}
	for len(data) > 0 {
		if err := ctx.Err(); err != nil {
			return err
		}
		p.compressed = len(data)
		if r.full() {
			r.page.NextCursor = p.token()
			return nil
		}
		start := bytes.LastIndex(data, header)
		if start < 0 {
			r.page.Incomplete = true
			break
		}
		input := bytes.NewReader(data[start:])
		data = data[:start]
		r.members--
		if err := r.gzip.Reset(input); err != nil {
			r.page.Incomplete = true
			p.plain = 0
			continue
		}
		r.gzip.Multistream(false)
		r.batch.Reset()
		_, err := io.CopyN(&r.batch, &r.gzip, maxMember+1)
		r.expanded -= r.batch.Len()
		if err != io.EOF || r.batch.Len() == 0 {
			r.page.Incomplete = true
			p.plain = 0
			continue
		}
		if input.Len() > 0 {
			r.page.Incomplete = true
		}
		rows := r.batch.Bytes()
		if p.plain > 0 {
			if p.plain > len(rows) || rows[p.plain-1] != '\n' {
				return ErrInvalidCursor
			}
			rows = rows[:p.plain]
		}
		if err := r.readRows(ctx, rows, p); err != nil || r.page.NextCursor != "" {
			return err
		}
		p.plain = 0
	}
	return nil
}

func (r *archiveReader) readRows(ctx context.Context, rows []byte, p position) error {
	for len(rows) > 0 {
		if err := ctx.Err(); err != nil {
			return err
		}
		p.plain = len(rows)
		if len(r.page.Records) >= r.query.Limit || r.lines == 0 {
			r.page.NextCursor = p.token()
			return nil
		}
		r.lines--
		i := bytes.LastIndexByte(rows[:len(rows)-1], '\n') + 1
		line := rows[i:]
		rows = rows[:i]
		var rec Record
		if len(line) > 32<<10 || line[len(line)-1] != '\n' || json.Unmarshal(line, &rec) != nil || rec.Message == "" {
			r.page.Incomplete = true
			continue
		}
		if r.query.Source != "" && r.query.Source != rec.Source ||
			r.query.Contains != "" && !strings.Contains(strings.ToLower(rec.Message), r.query.Contains) {
			continue
		}
		raw, _ := json.Marshal(rec)
		if len(raw)+1 > r.remaining {
			if len(r.page.Records) == 0 {
				r.page.Incomplete = true
				continue
			}
			r.page.NextCursor = p.token()
			return nil
		}
		r.remaining -= len(raw) + 1
		r.page.Records = append(r.page.Records, rec)
	}
	return nil
}
