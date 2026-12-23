package jiggler

import "testing"

func TestIsValidMode(t *testing.T) {
	for _, mode := range []string{ModeRelative, ModeAbsolute} {
		if !isValidMode(mode) {
			t.Errorf("%q should be accepted", mode)
		}
	}
	for _, mode := range []string{"", "disable", "relative\n", "absolute ", "../relative"} {
		if isValidMode(mode) {
			t.Errorf("%q should be rejected", mode)
		}
	}
}
