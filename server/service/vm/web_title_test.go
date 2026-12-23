package vm

import (
	"strings"
	"testing"
)

func TestIsValidWebTitle(t *testing.T) {
	for _, title := range []string{"", "NanoKVM", "办公室 KVM", strings.Repeat("a", 128)} {
		if !isValidWebTitle(title) {
			t.Errorf("%q should be accepted", title)
		}
	}
	if isValidWebTitle(strings.Repeat("a", 129)) {
		t.Error("a title over 128 runes should be rejected")
	}
}
