import { useEffect } from 'react';
import { useAtomValue, useSetAtom } from 'jotai';

import {
  controlRegionModeAtom,
  inputRegionAtom,
  inputRegionSelectingAtom
} from '@/jotai/screen.ts';

import { AutoRegionTracker } from './frame-detection.ts';
import { getMediaSize, sampleMediaFrame } from './geometry.ts';

export const AutoRegion = () => {
  const mode = useAtomValue(controlRegionModeAtom);
  const selecting = useAtomValue(inputRegionSelectingAtom);
  const setInputRegion = useSetAtom(inputRegionAtom);

  useEffect(() => {
    if (mode !== 'auto' || selecting) {
      return;
    }

    const canvas = document.createElement('canvas');
    let tracker = new AutoRegionTracker();
    let target: Element | null = null;
    let timer: number;

    const detect = () => {
      const screen = document.getElementById('screen');
      const size = screen && getMediaSize(screen);
      const image = screen && size && sampleMediaFrame(screen, size, canvas);

      if (screen !== target || !image) tracker = new AutoRegionTracker();
      target = screen;
      setInputRegion(image && size ? tracker.update(image, size) : null);

      // Sample more often while confirming a change, then return to 1 Hz.
      timer = window.setTimeout(detect, tracker.pending ? 500 : 1000);
    };

    detect();
    return () => window.clearTimeout(timer);
  }, [mode, selecting, setInputRegion]);

  useEffect(() => {
    if (mode !== 'auto') setInputRegion(null);
  }, [mode, setInputRegion]);

  return null;
};
