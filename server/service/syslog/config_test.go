package syslog

import (
	"os"
	"path/filepath"
	"reflect"
	"testing"
)

func TestSyslogSettings(t *testing.T) {
	path := filepath.Join(t.TempDir(), "remote-syslog.json")
	if got, err := loadConfig(path); err != nil || got.Enabled || got.ExposeToMCP {
		t.Fatalf("missing settings must default to off: %+v, %v", got, err)
	}
	cfg := localConfig(t)
	cfg.Persist, cfg.ExposeToMCP = true, true
	for _, sources := range [][]string{{"127.0.0.1"}, {}, {"10.0.0.20"}} {
		cfg.Sources = sources
		if err := saveConfig(path, cfg); err != nil {
			t.Fatal(err)
		}
		got, err := loadConfig(path)
		if err != nil || !reflect.DeepEqual(got, cfg) {
			t.Fatalf("settings changed on reload: %+v, %v", got, err)
		}
		if info, err := os.Stat(path); err != nil || info.Mode().Perm() != 0600 {
			t.Fatalf("unexpected file permissions: %v, %v", info, err)
		}
	}
}

func TestInvalidSettingsDoNotStartReceiver(t *testing.T) {
	path := filepath.Join(t.TempDir(), "remote-syslog.json")
	for _, data := range []string{
		`{"enabled":true,"listen":"127.0.0.1:5514","sources":[],"persist":"bad"}`,
		`{"enabled":true,"listen":"127.0.0.1:5514","sources":null}`,
		`{"enabled":true,"listen":"127.0.0.1:5514"}`,
	} {
		if err := os.WriteFile(path, []byte(data), 0600); err != nil {
			t.Fatal(err)
		}
		cfg, _ := loadConfig(path)
		if r, _ := Start(cfg); r != nil {
			r.Close()
			t.Fatal("invalid settings opened a UDP listener")
		}
	}
}
