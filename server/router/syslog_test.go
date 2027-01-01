package router

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"testing"

	"NanoKVM-Server/authn"
	"NanoKVM-Server/config"
	"NanoKVM-Server/middleware"
	"NanoKVM-Server/service/syslog"

	"github.com/gin-gonic/gin"
)

func TestSyslogPermissions(t *testing.T) {
	store := authn.NewStore(filepath.Join(t.TempDir(), "pwd"))
	conf := config.GetInstance()
	oldStore, oldAuth, oldJWT := authn.DefaultStore, conf.Authentication, conf.JWT
	t.Cleanup(func() {
		authn.DefaultStore, conf.Authentication, conf.JWT = oldStore, oldAuth, oldJWT
	})
	authn.DefaultStore, conf.Authentication = store, "enable"
	conf.JWT.SecretKey, conf.JWT.RefreshTokenDuration = "test-secret", 3600
	if err := store.Create("reader", "test-password", authn.RoleUser, authn.PermSyslogRead); err != nil {
		t.Fatal(err)
	}
	token := func(name string) string {
		t.Helper()
		user, err := store.Get(name)
		if err != nil {
			t.Fatal(err)
		}
		value, err := middleware.GenerateJWT(name, user.TokenVersion)
		if err != nil {
			t.Fatal(err)
		}
		return value
	}
	admin, reader := token("admin"), token("reader")
	logs := syslog.NewService(config.RemoteSyslog{Listen: "10.0.0.1:5514", Sources: []string{"10.0.0.2"}})
	defer logs.Close()
	r := gin.New()
	syslogRouter(r, logs)
	check := func(method, path, cookie string, want int) {
		t.Helper()
		w := httptest.NewRecorder()
		req := httptest.NewRequest(method, "/api/syslog/"+path, nil)
		req.AddCookie(&http.Cookie{Name: middleware.CookieName, Value: cookie})
		r.ServeHTTP(w, req)
		if w.Code != want {
			t.Fatalf("%s %s: got %d, want %d", method, path, w.Code, want)
		}
		if path == "status" && want == http.StatusOK {
			var rsp struct{ Data json.RawMessage }
			if json.Unmarshal(w.Body.Bytes(), &rsp) != nil || string(rsp.Data) != `{"enabled":false}` {
				t.Fatalf("unexpected status response: %s", w.Body)
			}
		}
	}
	paths := []string{"status", "logs", "logs?archive=true"}
	for _, path := range paths {
		check("GET", path, "", http.StatusUnauthorized)
		check("GET", path, admin, http.StatusOK)
		check("GET", path, reader, http.StatusOK)
	}
	check("GET", "config", admin, http.StatusOK)
	check("GET", "config", reader, http.StatusForbidden)
	check("POST", "config", reader, http.StatusForbidden)

	// Other grants must not open the viewer, even with the same session cookie.
	other := []authn.Permission{authn.PermConsoleView, authn.PermNetwork, authn.PermDevice, authn.PermMcp}
	if _, _, err := store.Update("admin", "reader", authn.UserPatch{Permissions: &other}); err != nil {
		t.Fatal(err)
	}
	for _, path := range paths {
		check("GET", path, reader, http.StatusForbidden)
	}
}
