package vm

import "testing"

func TestSwapSizeBounds(t *testing.T) {
	for _, size := range []int64{0, 64, 512} {
		if !isValidSwapSize(size) {
			t.Errorf("swap size %d should be accepted", size)
		}
	}
	for _, size := range []int64{-1, 513, 1 << 30} {
		if isValidSwapSize(size) {
			t.Errorf("swap size %d should be rejected", size)
		}
	}
}
