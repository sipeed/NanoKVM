package config

import (
	"os"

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

func Write(conf *Config) error {
	data, err := yaml.Marshal(&conf)
	if err != nil {
		log.Errorf("failed to marshal config: %v", err)
		return err
	}

	err = os.WriteFile(ConfigurationFile, data, 0644)
	if err != nil {
		log.Errorf("failed to write config: %v", err)
		return err
	}

	log.Debugf("write to %s successfully", ConfigurationFile)
	return nil
}
