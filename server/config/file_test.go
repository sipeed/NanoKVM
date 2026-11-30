package config

import "testing"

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
