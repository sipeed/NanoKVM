import { atom } from 'jotai';
import { atomWithStorage, createJSONStorage } from 'jotai/utils';

// Restore before the first render so a watching tab never briefly sends input.
export const viewOnlyAtom = atomWithStorage(
  'nano-kvm-view-only',
  false,
  createJSONStorage<boolean>(() => sessionStorage),
  { getOnInit: true }
);

// menu bar disabled items
export const menuDisabledItemsAtom = atom<string[]>([]);

// track how many submenus are currently open
export const submenuOpenCountAtom = atom(0);

// signal all toolbar menus to close
export const menuCloseSignalAtom = atom(0);

// web title
export const webTitleAtom = atom('');

// menu display mode: 'off' | 'auto' | 'always'
export const menuDisplayModeAtom = atom<string>('auto');

// show the remote keyboard lock-status indicator beside the menu bar
export const keyboardLedStatusVisibleAtom = atom(true);
