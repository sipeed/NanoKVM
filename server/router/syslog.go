package router

import (
	"NanoKVM-Server/authn"
	"NanoKVM-Server/middleware"
	"NanoKVM-Server/service/syslog"

	"github.com/gin-gonic/gin"
)

func syslogRouter(r *gin.Engine, service *syslog.Service) {
	admin := r.Group("/api/syslog").Use(
		middleware.CheckToken(),
		middleware.RequireRole(authn.RoleAdmin),
	)
	admin.GET("/config", service.GetConfig)
	admin.POST("/config", service.SetConfig)
	admin.GET("/logs", service.GetLogs)
}
