package router

import (
	"NanoKVM-Server/authn"
	"NanoKVM-Server/middleware"
	"NanoKVM-Server/service/syslog"

	"github.com/gin-gonic/gin"
)

func syslogRouter(r *gin.Engine, service *syslog.Service) {
	api := r.Group("/api/syslog", middleware.CheckToken())
	admin := middleware.RequireRole(authn.RoleAdmin)
	read := middleware.RequirePermission(authn.PermSyslogRead)
	api.GET("/config", admin, service.GetConfig)
	api.POST("/config", admin, service.SetConfig)
	api.GET("/status", read, service.GetStatus)
	api.GET("/logs", read, service.GetLogs)
}
