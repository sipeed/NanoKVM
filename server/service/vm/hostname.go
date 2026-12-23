package vm

import (
	"os"
	"os/exec"
	"regexp"
	"strings"
	"sync"

	"NanoKVM-Server/proto"

	"github.com/gin-gonic/gin"
	log "github.com/sirupsen/logrus"
)

const (
	BootHostnameFile = "/boot/hostname"
	EtcHostname      = "/etc/hostname"
	EtcHosts         = "/etc/hosts"
)

// hostnamePattern is one RFC 1123 label. S10uuid reads the hostname at boot and
// substitutes it into /etc/hosts as root, so only letters, digits and hyphens
// may reach the files it reads.
var hostnamePattern = regexp.MustCompile(`^[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?$`)

// hostnameMu serializes writes to /etc/hosts, /boot/hostname and /etc/hostname.
// Without it concurrent requests can leave the boot and runtime hostname files
// with different values.
var hostnameMu sync.Mutex

func isValidHostname(hostname string) bool {
	return hostnamePattern.MatchString(hostname)
}

func (s *Service) SetHostname(c *gin.Context) {
	var req proto.SetHostnameReq
	var rsp proto.Response

	if err := proto.ParseFormRequest(c, &req); err != nil {
		rsp.ErrRsp(c, -1, "invalid arguments")
		return
	}
	if !isValidHostname(req.Hostname) {
		rsp.ErrRsp(c, -1, "invalid hostname")
		return
	}

	hostnameMu.Lock()
	defer hostnameMu.Unlock()

	dataRead, err := os.ReadFile(EtcHostname)
	if err != nil {
		rsp.ErrRsp(c, -1, "read Hostname failed")
		return
	}

	oldHostname := strings.Replace(string(dataRead), "\n", "", -1)

	// An empty old name would match between every character of /etc/hosts and
	// expand the file on each call.
	if oldHostname != "" && oldHostname != req.Hostname {
		dataRead, err = os.ReadFile(EtcHosts)
		if err != nil {
			rsp.ErrRsp(c, -1, "read Hosts failed")
			return
		}

		data := []byte(strings.Replace(string(dataRead), oldHostname, req.Hostname, -1))

		if err := os.WriteFile(EtcHosts, data, 0o644); err != nil {
			rsp.ErrRsp(c, -2, "failed to write data")
			return
		}
	}

	data := []byte(req.Hostname)

	if err := os.WriteFile(BootHostnameFile, data, 0o644); err != nil {
		rsp.ErrRsp(c, -2, "failed to write data")
		return
	}

	if err := os.WriteFile(EtcHostname, data, 0o644); err != nil {
		rsp.ErrRsp(c, -3, "failed to write data")
		return
	}

	rsp.OkRsp(c)
	log.Debugf("set Hostname: %s", req.Hostname)

	_ = exec.Command("hostname", "-F", EtcHostname).Run()
}

func (s *Service) GetHostname(c *gin.Context) {
	var rsp proto.Response

	data, err := os.ReadFile(EtcHostname)
	if err != nil {
		rsp.ErrRsp(c, -1, "read Hostname failed")
		return
	}

	rsp.OkRspWithData(c, &proto.GetHostnameRsp{
		Hostname: strings.Replace(string(data), "\n", "", -1),
	})
	log.Debugf("get Hostname successful")
}
