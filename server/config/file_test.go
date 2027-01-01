package config

import (
	"bytes"
	"os"
	"path/filepath"
	"reflect"
	"sync"
	"testing"

	"github.com/spf13/viper"
	"gopkg.in/yaml.v3"
)

func TestParseKeepsDefaultSessionLimitForOldFiles(t *testing.T) {
	conf, err := parse([]byte("proto: http\nport:\n  http: 80\n  https: 443\n"))
	if err != nil {
		t.Fatal(err)
	}
	if conf.Terminal.MaxSessions != DefaultMaxTerminalSessions {
		t.Fatalf("MaxSessions = %d, want %d", conf.Terminal.MaxSessions, DefaultMaxTerminalSessions)
	}
}

func TestParseKeepsExplicitUnlimitedSessionLimit(t *testing.T) {
	conf, err := parse([]byte("terminal:\n  maxSessions: 0\n"))
	if err != nil {
		t.Fatal(err)
	}
	if conf.Terminal.MaxSessions != 0 {
		t.Fatalf("MaxSessions = %d, want 0", conf.Terminal.MaxSessions)
	}
}

func TestRemoteSyslogConfig(t *testing.T) {
	const data = `remoteSyslog:
  enabled: true
  listen: "10.0.0.10:5514"
  sources: ["10.0.0.20", "10.0.0.21"]
  persist: true
  exposeToMCP: true`
	v := viper.New()
	v.SetConfigType("yaml")
	if err := v.ReadConfig(bytes.NewBufferString(data)); err != nil {
		t.Fatal(err)
	}
	var loaded Config
	if err := v.Unmarshal(&loaded); err != nil {
		t.Fatal(err)
	}
	want := RemoteSyslog{
		Enabled: true, Listen: "10.0.0.10:5514", Sources: []string{"10.0.0.20", "10.0.0.21"},
		Persist: true, ExposeToMCP: true,
	}
	if !reflect.DeepEqual(loaded.RemoteSyslog, want) {
		t.Fatalf("startup config = %+v", loaded.RemoteSyslog)
	}
	// Changes to other settings must preserve the syslog configuration.
	out, err := yaml.Marshal(&loaded)
	if err != nil {
		t.Fatal(err)
	}
	read, err := parse(out)
	if err != nil {
		t.Fatal(err)
	}
	if !reflect.DeepEqual(read.RemoteSyslog, want) {
		t.Fatalf("round-trip config = %+v", read.RemoteSyslog)
	}
}

func TestConcurrentSettingsEdits(t *testing.T) {
	path := filepath.Join(t.TempDir(), "server.yaml")
	if err := os.WriteFile(path, []byte("proto: http\n"), 0640); err != nil {
		t.Fatal(err)
	}
	if err := os.Chmod(path, 0640); err != nil {
		t.Fatal(err)
	}
	var wg sync.WaitGroup
	for _, change := range []func(*Config){
		func(c *Config) {
			c.RemoteSyslog = RemoteSyslog{Enabled: true, Listen: "127.0.0.1:5514", Sources: []string{"127.0.0.1"}}
		},
		func(c *Config) { c.Proto = "https" },
		func(c *Config) { c.Terminal.MaxSessions = 3 },
	} {
		wg.Go(func() {
			if err := updateFile(path, change); err != nil {
				t.Error(err)
			}
		})
	}
	wg.Wait()
	data, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	cfg, err := parse(data)
	if err != nil || !cfg.RemoteSyslog.Enabled || cfg.Proto != "https" || cfg.Terminal.MaxSessions != 3 {
		t.Fatalf("lost settings: %s", data)
	}
	if info, err := os.Stat(path); err != nil || info.Mode().Perm() != 0640 {
		t.Fatal("permissions changed")
	}
}
