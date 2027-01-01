package syslog

import (
	"bytes"
	"compress/gzip"
	"encoding/json"
	"errors"
	"log"
	"os"
	"path/filepath"
	"syscall"
	"time"

	"NanoKVM-Server/utils"
)

const (
	archiveDir    = "/etc/kvm/remote-syslog"
	flushInterval = 2 * time.Hour
	retryInterval = time.Minute
	minInterval   = 5 * time.Second
	maxBatch      = 256 << 10
	maxSegment    = 1 << 20
	maxArchive    = 16 << 20
	maxSegments   = 32
	reserve       = 64 << 20
	retention     = 14 * 24 * time.Hour
	segmentName   = "20060102T150405.000000000Z.jsonl.gz"
)

// The receive loop owns all archive state. Each append is one complete gzip
// member, so a reader can decompress the file while the receiver is running.
type archive struct {
	dir            string
	pending        bytes.Buffer
	deadline, last time.Time
	current        string
	failed         bool
}

func (a *archive) add(rec Record, urgent bool) {
	if a.pending.Len() < maxBatch {
		_ = json.NewEncoder(&a.pending).Encode(rec)
	}
	if !a.failed && (urgent || a.pending.Len() >= maxBatch) {
		// Coalesce repeated urgent messages and bound write frequency even
		// if a host floods the socket. A full buffer drops excess records.
		a.deadline = a.last.Add(minInterval)
	}
}

func (a *archive) flush(now time.Time) {
	a.deadline = now.Add(flushInterval)
	var out bytes.Buffer
	if a.pending.Len() > 0 {
		a.last = now
		z, _ := gzip.NewWriterLevel(&out, gzip.BestSpeed)
		_, _ = z.Write(a.pending.Bytes())
		_ = z.Close()
	}
	// Apply retention even if all senders have gone quiet.
	err := a.append(now.UTC(), out.Bytes())
	if err != nil {
		// Keep one bounded batch and avoid retrying on each arriving packet.
		a.deadline = now.Add(retryInterval)
		if !a.failed {
			log.Printf("remote syslog archive: %v", err)
		}
	}
	a.failed = err != nil
}

func (a *archive) append(now time.Time, data []byte) error {
	if err := os.Mkdir(a.dir, 0700); err != nil && !errors.Is(err, os.ErrExist) {
		return err
	}
	info, err := os.Lstat(a.dir)
	if err != nil {
		return err
	}
	if !info.IsDir() || info.Mode().Perm()&0077 != 0 {
		return errors.New("remote syslog requires a private directory")
	}
	if err := a.prune(now, int64(len(data))); err != nil || len(data) == 0 {
		return err
	}

	_, available, err := utils.Statfs(a.dir)
	if err != nil {
		return err
	}
	if available < reserve+uint64(len(data)) {
		return errors.New("insufficient free space")
	}

	flags := os.O_WRONLY | os.O_APPEND | syscall.O_NOFOLLOW
	name := a.current
	if name == "" {
		flags |= os.O_CREATE | os.O_EXCL
		name = now.Format(segmentName)
	}
	f, err := os.OpenFile(filepath.Join(a.dir, name), flags, 0600)
	if err != nil {
		return err
	}
	defer f.Close()
	n, err := f.Write(data)
	if n == len(data) {
		// Once a complete member is visible, replaying it after a sync
		// failure could duplicate every record in the batch.
		a.pending.Reset()
	}
	if err == nil {
		err = f.Sync()
	}
	if err != nil {
		a.current = ""
		return err
	}
	a.current = name
	return nil
}

func (a *archive) prune(now time.Time, extra int64) error {
	entries, err := os.ReadDir(a.dir)
	if err != nil {
		return err
	}
	var kept []os.FileInfo
	var size int64
	current := ""
	for _, e := range entries {
		created, err := time.Parse(segmentName, e.Name())
		if err != nil || created.Format(segmentName) != e.Name() || !e.Type().IsRegular() {
			continue
		}
		if now.Sub(created) >= retention {
			if err := os.Remove(filepath.Join(a.dir, e.Name())); err != nil {
				return err
			}
			continue
		}
		st, err := e.Info()
		if err != nil {
			return err
		}
		kept = append(kept, st)
		size += st.Size()
		if e.Name() == a.current && st.Size()+extra <= maxSegment && created.Truncate(24*time.Hour).Equal(now.Truncate(24*time.Hour)) {
			current = e.Name()
		}
	}
	// ReadDir sorts by filename, hence also by UTC creation time.
	for i, st := range kept {
		count := len(kept) - i
		if extra > 0 && current == "" {
			count++
		}
		if size+extra <= maxArchive && count <= maxSegments {
			break
		}
		if err := os.Remove(filepath.Join(a.dir, st.Name())); err != nil {
			return err
		}
		if current == st.Name() {
			current = ""
		}
		size -= st.Size()
	}
	a.current = current
	return nil
}
