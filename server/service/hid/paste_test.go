package hid

import "testing"

// Symbols must land on the keys engraved on a JIS (106/109) keyboard, not their US positions.
func TestLangueSwitchJapaneseJIS(t *testing.T) {
	m := LangueSwitch(charMap, "ja")

	want := map[rune]Char{
		'"':  {2, 31},
		'\'': {2, 36},
		'(':  {2, 37},
		')':  {2, 38},
		'=':  {2, 45},
		'^':  {0, 46},
		'~':  {2, 46},
		'@':  {0, 47},
		'`':  {2, 47},
		'[':  {0, 48},
		'{':  {2, 48},
		']':  {0, 50},
		'}':  {2, 50},
		'+':  {2, 51},
		':':  {0, 52},
		'*':  {2, 52},
		'\\': {0, 135},
		'_':  {2, 135},
		'|':  {2, 137},
		// unchanged from US
		'a': {0, 4},
		'%': {2, 34},
		';': {0, 51},
		'/': {0, 56},
	}
	for r, w := range want {
		if got := m[r]; got != w {
			t.Errorf("%q = %+v, want %+v", r, got, w)
		}
	}

	// the base map must stay untouched
	if charMap['"'] != (Char{2, 52}) {
		t.Errorf("base charMap was modified: '\"' = %+v", charMap['"'])
	}
}
