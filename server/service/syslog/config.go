package syslog

import (
	"encoding/json"
	"errors"
	"log"
	"os"
	"path/filepath"
)

const configFile = "/etc/kvm/remote-syslog.json"

type Config struct {
	Enabled     bool     `json:"enabled"`
	Listen      string   `json:"listen"`
	Sources     []string `json:"sources"`
	Persist     bool     `json:"persist"`
	ExposeToMCP bool     `json:"exposeToMCP"`
}

// Open starts the receiver only when explicitly enabled in its own settings.
func Open() *Service {
	cfg, err := loadConfig(configFile)
	if err != nil {
		log.Printf("remote syslog disabled: %v", err)
	}
	return NewService(cfg)
}

func loadConfig(path string) (Config, error) {
	data, err := os.ReadFile(path)
	if errors.Is(err, os.ErrNotExist) {
		return Config{}, nil
	}
	if err != nil {
		return Config{}, err
	}
	var cfg Config
	if err := json.Unmarshal(data, &cfg); err != nil {
		return Config{}, err
	}
	return cfg, nil
}

// The service serialises settings changes. Replace the previous file only
// after the entire new configuration has been written and synced.
func saveConfig(path string, cfg Config) error {
	data, err := json.Marshal(cfg)
	if err != nil {
		return err
	}
	tmp, err := os.CreateTemp(filepath.Dir(path), ".remote-syslog.*")
	if err != nil {
		return err
	}
	defer os.Remove(tmp.Name())
	if _, err = tmp.Write(append(data, '\n')); err == nil {
		err = tmp.Sync()
	}
	if closeErr := tmp.Close(); err == nil {
		err = closeErr
	}
	if err != nil {
		return err
	}
	return os.Rename(tmp.Name(), path)
}
