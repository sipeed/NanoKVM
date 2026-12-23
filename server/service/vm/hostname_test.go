package vm

import (
	"strings"
	"testing"
)

func TestIsValidHostname(t *testing.T) {
	for _, name := range []string{"kvm", "kvm-1a2b", "Office-KVM", "a", "7", strings.Repeat("a", 63)} {
		if !isValidHostname(name) {
			t.Errorf("%q should be accepted", name)
		}
	}

	for _, name := range []string{
		"", "-kvm", "kvm-", "kvm local", "kvm.local", "kvm/x", "kvm\n", "a\nb", "$(id)", "`id`", "kvm;id", "kvm&",
		"zz/zz/\n1w /etc/init.d/S98x.sh\n#", strings.Repeat("a", 64),
	} {
		if isValidHostname(name) {
			t.Errorf("%q should be rejected", name)
		}
	}
}
