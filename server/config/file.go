package config

import (
	"os"
	"path/filepath"
	"sync"

	log "github.com/sirupsen/logrus"
	"gopkg.in/yaml.v3"
)

const ConfigurationFile = "/etc/kvm/server.yaml"

func Read() (*Config, error) {
	data, err := os.ReadFile(ConfigurationFile)
	if err != nil {
		log.Errorf("failed to read config: %v", err)
		return nil, err
	}

	conf, err := parse(data)
	if err != nil {
		log.Fatalf("failed to unmarshal config: %v", err)
		return nil, err
	}

	log.Debugf("read %s successfully", ConfigurationFile)
	return conf, nil
}

// parse decodes a configuration file. Fields missing from older files keep
// their defaults, so a later Write does not persist zero values for them.
// For example, a file without a terminal section must not become
// maxSessions: 0, which means unlimited.
func parse(data []byte) (*Config, error) {
	conf := Config{
		Terminal: Terminal{MaxSessions: DefaultMaxTerminalSessions},
	}
	if err := yaml.Unmarshal(data, &conf); err != nil {
		return nil, err
	}
	return &conf, nil
}

var fileMu sync.Mutex

// Update serialises settings edits so a change in one section cannot undo a
// simultaneous change in another. Always start from the current file.
func Update(change func(*Config)) error {
	return updateFile(ConfigurationFile, change)
}

func updateFile(path string, change func(*Config)) error {
	fileMu.Lock()
	defer fileMu.Unlock()
	data, err := os.ReadFile(path)
	if err != nil {
		return err
	}
	conf, err := parse(data)
	if err != nil {
		return err
	}
	change(conf)
	return writeFile(path, conf)
}

func Write(conf *Config) error {
	fileMu.Lock()
	defer fileMu.Unlock()
	return writeFile(ConfigurationFile, conf)
}

func writeFile(path string, conf *Config) error {
	info, err := os.Stat(path)
	if err != nil {
		return err
	}
	data, err := yaml.Marshal(conf)
	if err != nil {
		return err
	}

	dir := filepath.Dir(path)
	tmp, err := os.CreateTemp(dir, ".server.yaml.*")
	if err != nil {
		return err
	}
	defer os.Remove(tmp.Name())
	if err = tmp.Chmod(info.Mode().Perm()); err == nil {
		_, err = tmp.Write(data)
	}
	if err == nil {
		err = tmp.Sync()
	}
	if closed := tmp.Close(); err == nil {
		err = closed
	}
	if err != nil {
		return err
	}
	return os.Rename(tmp.Name(), path)
}
