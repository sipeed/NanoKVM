import type { InputRegion, Resolution } from '@/types';

// Adapted from NanoKVM-Go's Portal detector. Be conservative on desktop frames:
// dark themes and thin menu bars are part of the interactive area.
const maxBlackLevel = 12;
// Allow up to 15 gray levels of codec noise while retaining #101010 against black.
const colorToleranceSquared = 3 * 15 * 15;
const minBorderRatio = 0.05;
const maxBorderRatio = 0.425;
const maxBorderDifference = 0.02;

function estimateBorderColor({ data, width, height }: ImageData) {
  const w = Math.max(1, Math.floor(width * 0.04));
  const h = Math.max(1, Math.floor(height * 0.04));
  let count = 0;
  let r = 0;
  let g = 0;
  let b = 0;
  for (const top of [0, height - h]) {
    for (const left of [0, width - w]) {
      for (let y = top; y < top + h; y++) {
        for (let x = left; x < left + w; x++) {
          const i = (y * width + x) * 4;
          if (Math.max(data[i], data[i + 1], data[i + 2]) > maxBlackLevel) continue;
          count++;
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
        }
      }
    }
  }
  // Ignore isolated bright pixels without averaging toolbar colors into black.
  if (count < 4 * w * h * 0.88) return null;
  return { r: r / count, g: g / count, b: b / count };
}

// Require content on three of five adjacent lines to ignore isolated noise.
// Count the whole line, including the very top and bottom of the desktop.
function findInset(lines: Uint16Array, lineLength: number, reverse: boolean) {
  const minPixels = lineLength * 0.02;
  const strongPixels = lineLength * 0.1;
  const count = (offset: number) => lines[reverse ? lines.length - 1 - offset : offset];

  for (let start = 0; start < lines.length; start++) {
    if (count(start) < minPixels) continue;
    let hits = 0;
    let strong = -1;
    for (let i = start; i < Math.min(start + 5, lines.length); i++) {
      const pixels = count(i);
      if (pixels < minPixels) continue;
      // Prefer a clear edge over compression ringing immediately before it.
      // A thin toolbar covering the whole width still counts on its own.
      if (strong < 0 && pixels >= strongPixels) strong = i;
      if (++hits === 3) return strong < 0 ? start : strong;
    }
  }
  return lines.length;
}

function symmetric(start: number, end: number, size: number) {
  return (
    Math.min(start, end) >= size * minBorderRatio &&
    Math.max(start, end) <= size * maxBorderRatio &&
    Math.abs(start - end) <= size * maxBorderDifference
  );
}

export function detectInputRegion(image: ImageData, frame: Resolution): InputRegion | null {
  const { data, width, height } = image;
  if (width < 32 || height < 32) return null;

  const border = estimateBorderColor(image);
  if (!border) return null;

  const rows = new Uint16Array(height);
  const columns = new Uint16Array(width);
  for (let y = 0, i = 0; y < height; y++) {
    for (let x = 0; x < width; x++, i += 4) {
      const dr = data[i] - border.r;
      const dg = data[i + 1] - border.g;
      const db = data[i + 2] - border.b;
      if (dr * dr + dg * dg + db * db > colorToleranceSquared) {
        rows[y]++;
        columns[x]++;
      }
    }
  }

  const top = findInset(rows, width, false);
  const bottom = findInset(rows, width, true);
  // Check the measured extent before ignoring asymmetric margins. Otherwise a
  // floating dialog on a black desktop can look like a full-height phone.
  if (height - top - bottom < Math.max(32, height * 0.7)) return null;
  const left = findInset(columns, height, false);
  const right = findInset(columns, height, true);
  if (width - left - right < Math.max(32, width * 0.15)) return null;

  const cropX = symmetric(left, right, width);
  const cropY = symmetric(top, bottom, height);
  if (!cropX && !cropY) return null;

  // Round the insets separately so an uncropped edge stays on the frame.
  const x = cropX ? Math.round((left * frame.width) / width) : 0;
  const y = cropY ? Math.round((top * frame.height) / height) : 0;
  return {
    frameWidth: frame.width,
    frameHeight: frame.height,
    left: x,
    top: y,
    width: frame.width - x - (cropX ? Math.round((right * frame.width) / width) : 0),
    height: frame.height - y - (cropY ? Math.round((bottom * frame.height) / height) : 0)
  };
}

function sameRegion(a: InputRegion | null, b: InputRegion | null) {
  if (!a || !b) return a === b;
  const tolerance = Math.max(2, Math.round(Math.max(a.frameWidth, a.frameHeight) * 0.002));
  return (
    a.frameWidth === b.frameWidth &&
    a.frameHeight === b.frameHeight &&
    Math.abs(a.left - b.left) <= tolerance &&
    Math.abs(a.top - b.top) <= tolerance &&
    Math.abs(a.width - b.width) <= tolerance &&
    Math.abs(a.height - b.height) <= tolerance
  );
}

// Coarsely quantized brightness at 7 x 5 points inside the proposed desktop.
function contentSignature({ data, width, height }: ImageData, region: InputRegion) {
  let signature = '';
  for (let row = 0; row < 5; row++) {
    const y = region.top + ((row + 0.5) * region.height) / 5;
    const sy = Math.floor((y * height) / region.frameHeight);
    for (let col = 0; col < 7; col++) {
      const x = region.left + ((col + 0.5) * region.width) / 7;
      const sx = Math.floor((x * width) / region.frameWidth);
      const i = (sy * width + sx) * 4;
      const luma = data[i] * 0.2126 + data[i + 1] * 0.7152 + data[i + 2] * 0.0722;
      signature += Math.floor(luma / 16).toString(16);
    }
  }
  return signature;
}

export class AutoRegionTracker {
  private active: InputRegion | null = null;
  private candidate: InputRegion | null = null;
  private confirmations = 0;
  private firstSignature = '';
  private changed = false;

  get pending() {
    return this.confirmations > 0;
  }

  update(image: ImageData, frame: Resolution) {
    if (
      this.active &&
      (this.active.frameWidth !== frame.width || this.active.frameHeight !== frame.height)
    ) {
      this.active = null;
    }

    const next = detectInputRegion(image, frame);
    if (sameRegion(this.active, next)) {
      this.confirmations = 0;
      return this.active;
    }

    const signature = next ? contentSignature(image, next) : '';
    if (!this.pending || !sameRegion(this.candidate, next)) {
      this.candidate = next;
      this.confirmations = 0;
      this.firstSignature = signature;
      this.changed = false;
    }
    if (signature !== this.firstSignature) this.changed = true;

    // A static, centered window needs more evidence than a changing desktop
    // or a portrait source that fills the height of the frame.
    const portrait = next && next.width < next.height && next.height >= frame.height * 0.9;
    const required = !next || this.changed || portrait ? 4 : 8;
    if (++this.confirmations >= required) {
      this.active = next;
      this.confirmations = 0;
    }
    return this.active;
  }
}
