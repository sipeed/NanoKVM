package mjpeg

import (
	"context"
	"net/http"
	"net/http/httptest"
	"sync/atomic"
	"testing"
	"time"

	"NanoKVM-Server/common"

	"github.com/gin-gonic/gin"
)

// viewer is an open stream whose response the test can watch and stall.
type viewer struct {
	header http.Header
	frames chan struct{} // one value per complete frame
	resume chan struct{} // writes wait for this to close, unless it is nil
	leave  context.CancelFunc
	left   chan struct{} // closed when Connect has returned
	late   atomic.Int32  // writes after that
}

func (v *viewer) Header() http.Header { return v.header }

func (v *viewer) WriteHeader(int) {}

func (v *viewer) Flush() { v.frames <- struct{}{} }

func (v *viewer) Write(data []byte) (int, error) {
	select {
	case <-v.left:
		v.late.Add(1)
	default:
	}
	if v.resume != nil {
		<-v.resume
	}
	return len(data), nil
}

func useTestStreamer(t *testing.T) {
	gin.SetMode(gin.TestMode)
	previous := streamer
	streamer = NewStreamer()
	streamer.running = 1 // the tests start the capture themselves
	t.Cleanup(func() { streamer = previous })
}

func connect(t *testing.T, resume chan struct{}) *viewer {
	t.Helper()
	ctx, cancel := context.WithCancel(context.Background())
	t.Cleanup(cancel)
	v := &viewer{
		header: make(http.Header),
		frames: make(chan struct{}, 16),
		resume: resume,
		leave:  cancel,
		left:   make(chan struct{}),
	}
	c, _ := gin.CreateTestContext(v)
	c.Request = httptest.NewRequest(http.MethodGet, "/api/stream/mjpeg", nil).WithContext(ctx)

	viewers := len(streamer.getClients())
	go func() {
		Connect(c)
		close(v.left)
	}()
	for deadline := time.Now().Add(time.Second); len(streamer.getClients()) == viewers; {
		if time.Now().After(deadline) {
			t.Fatal("viewer was not added")
		}
		time.Sleep(time.Millisecond)
	}
	return v
}

// startCapture streams the frames sent to capture. Closing it leaves the
// picture unchanged from then on.
func startCapture() (capture chan []byte, stopped chan struct{}) {
	capture = make(chan []byte)
	stopped = make(chan struct{})
	acquire := func(_, _, _, _ uint16) *common.VideoFrame {
		if data, ok := <-capture; ok {
			return common.NewVideoFrame(data, 0, 0, nil)
		}
		return common.NewVideoFrame(nil, 5, 0, nil)
	}
	go func() {
		streamer.streamFrames(&common.Screen{FPS: 30, Quality: 80}, acquire, func() {})
		close(stopped)
	}()
	return capture, stopped
}

func waitFor(t *testing.T, event <-chan struct{}, name string) {
	t.Helper()
	select {
	case <-event:
	case <-time.After(time.Second):
		t.Fatalf("timed out waiting for %s", name)
	}
}

func sendFrame(t *testing.T, capture chan<- []byte) {
	t.Helper()
	select {
	case capture <- []byte("frame"):
	case <-time.After(time.Second):
		t.Fatal("capture is blocked")
	}
}

func TestViewerIsNotWrittenToAfterConnectReturns(t *testing.T) {
	useTestStreamer(t)
	v := connect(t, nil)
	capture, stopped := startCapture()

	sendFrame(t, capture)
	waitFor(t, v.frames, "the first frame")

	// The streamer has already picked its viewers for the next frame.
	v.leave()
	waitFor(t, v.left, "Connect to return")
	sendFrame(t, capture)
	close(capture)
	waitFor(t, stopped, "the streamer to stop")

	if writes := v.late.Load(); writes != 0 {
		t.Fatalf("%d writes to the response after Connect returned", writes)
	}
}

func TestStalledViewerDoesNotHoldUpOthers(t *testing.T) {
	useTestStreamer(t)
	resume := make(chan struct{})
	stalled := connect(t, resume)
	watching := connect(t, nil)
	capture, stopped := startCapture()

	for range 5 {
		sendFrame(t, capture)
		waitFor(t, watching.frames, "a frame for the other viewer")
	}

	// Once its session has ended, the stalled viewer can only finish the frame
	// that was already on its way.
	stalled.leave()
	close(resume)
	waitFor(t, stalled.left, "the stalled viewer to leave")
	if frames := len(stalled.frames); frames > 1 {
		t.Fatalf("stalled viewer got %d frames, want at most 1", frames)
	}

	watching.leave()
	close(capture)
	waitFor(t, stopped, "the streamer to stop")
}

func TestSlowViewerGetsNewestFrame(t *testing.T) {
	c := newClient()
	for _, frame := range []string{"first", "second", "third"} {
		c.offer([]byte(frame))
	}

	if frame := <-c.frames; string(frame) != "third" {
		t.Fatalf("frame = %q, want the newest one", frame)
	}
	if waiting := len(c.frames); waiting != 0 {
		t.Fatalf("%d older frames still waiting", waiting)
	}
}
