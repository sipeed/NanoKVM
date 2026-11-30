package hid

import "testing"

func TestGetCharMapEqualsKey(t *testing.T) {
	for _, tt := range []struct {
		name     string
		language string
		want     Char
	}{
		{name: "German", language: "de", want: Char{Modifiers: 0x02, Code: 0x27}},
		{name: "US", language: "", want: Char{Modifiers: 0x00, Code: 0x2e}},
	} {
		t.Run(tt.name, func(t *testing.T) {
			if got := GetCharMap(tt.language)['=']; got != tt.want {
				t.Fatalf("equals key = %+v, want %+v", got, tt.want)
			}
		})
	}
}
