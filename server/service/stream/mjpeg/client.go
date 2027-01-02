package mjpeg

import (
	"strconv"

	"github.com/gin-gonic/gin"
	log "github.com/sirupsen/logrus"
)

var crlf = []byte("\r\n")

// client passes frames from the streamer to the handler of one viewer. The
// streamer must not write the response itself: gin reuses the context for
// another request as soon as the handler returns.
type client struct {
	frames chan []byte
}

func newClient() *client {
	return &client{frames: make(chan []byte, 1)}
}

// offer never waits. A frame the viewer has not picked up yet is replaced, so a
// slow viewer skips frames and still gets the newest one.
func (c *client) offer(frame []byte) {
	select {
	case <-c.frames:
	default:
	}

	select {
	case c.frames <- frame:
	default:
	}
}

// serve writes frames to the response until the viewer leaves or its session
// ends.
func (c *client) serve(ctx *gin.Context) {
	request := ctx.Request.Context()

	for request.Err() == nil {
		select {
		case <-request.Done():
		case frame := <-c.frames:
			if err := writeFrame(ctx.Writer, frame); err != nil {
				log.Debugf("failed to write mjpeg frame to %s: %s", ctx.Request.RemoteAddr, err)
				return
			}
		}
	}
}

func writeFrame(w gin.ResponseWriter, data []byte) error {
	header := "--frame\r\nContent-Type: image/jpeg\r\nContent-Length: " + strconv.Itoa(len(data)) + "\r\n\r\n"
	if _, err := w.WriteString(header); err != nil {
		return err
	}

	if _, err := w.Write(data); err != nil {
		return err
	}

	if _, err := w.Write(crlf); err != nil {
		return err
	}

	w.Flush()
	return nil
}
