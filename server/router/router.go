package router

import (
	"fmt"
	"os"
	"path/filepath"

	"NanoKVM-Server/service/auth"
	"NanoKVM-Server/service/controlmode"
	"NanoKVM-Server/service/picoclaw"
	"NanoKVM-Server/service/syslog"
	"NanoKVM-Server/service/ws"
	"NanoKVM-Server/webcache"

	"github.com/gin-gonic/contrib/static"
	"github.com/gin-gonic/gin"
	log "github.com/sirupsen/logrus"
)

func Init(r *gin.Engine, logs *syslog.Service) {
	web(r)
	server(r, logs)
	log.Debugf("router init done")
}

func web(r *gin.Engine) {
	execPath, err := os.Executable()
	if err != nil {
		panic("invalid executable path")
	}

	execDir := filepath.Dir(execPath)
	webPath := fmt.Sprintf("%s/web", execDir)

	r.Use(webcache.Headers(webPath))
	r.Use(static.Serve("/", static.LocalFile(webPath, true)))
}

func server(r *gin.Engine, logs *syslog.Service) {
	control := controlmode.GetManager()
	picoclawService := picoclaw.NewService(control)

	auth.SessionNotifier = ws.GetManager().NotifyUser

	authRouter(r)
	applicationRouter(r)
	vmRouter(r)
	streamRouter(r)
	storageRouter(r)
	networkRouter(r)
	hidRouter(r)
	controlRouter(r, control, picoclawService)
	mcpRouter(r, control, picoclawService, logs)
	syslogRouter(r, logs)
	picoclawRouter(r, picoclawService)
	wsRouter(r)
	downloadRouter(r)
	extensionsRouter(r)
}

func LoopbackHTTPAllowedPaths() []string {
	paths := PicoclawLoopbackHTTPAllowedPaths()
	paths = append(paths, HIDLoopbackHTTPAllowedPaths()...)
	return paths
}
