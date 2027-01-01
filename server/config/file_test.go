package config

import (
	"bytes"
	"reflect"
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
