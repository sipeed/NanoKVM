import { InputRegion } from '@/types';

export type MediaSize = {
  width: number;
  height: number;
};

export type FrameContent = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export type RenderedMediaRect = FrameContent;

const aspectRatioTolerance = 0.01;
const mediaWidthAttribute = 'data-media-width';
const mediaHeightAttribute = 'data-media-height';

export const fullFrameContent = (mediaSize: MediaSize): FrameContent => ({
  left: 0,
  top: 0,
  width: mediaSize.width,
  height: mediaSize.height
});

export function getMediaSize(screen: Element): MediaSize | null {
  const dataWidth = Number(screen.getAttribute(mediaWidthAttribute));
  const dataHeight = Number(screen.getAttribute(mediaHeightAttribute));
  if (dataWidth > 0 && dataHeight > 0) {
    return { width: dataWidth, height: dataHeight };
  }

  if (screen instanceof HTMLVideoElement && screen.videoWidth > 0 && screen.videoHeight > 0) {
    return { width: screen.videoWidth, height: screen.videoHeight };
  }

  if (screen instanceof HTMLImageElement && screen.naturalWidth > 0 && screen.naturalHeight > 0) {
    return { width: screen.naturalWidth, height: screen.naturalHeight };
  }

  return null;
}

export function isMediaReady(screen: Element) {
  if (screen instanceof HTMLVideoElement) {
    return screen.readyState >= 2 && !!getMediaSize(screen);
  }

  if (screen instanceof HTMLImageElement) {
    return !!getMediaSize(screen);
  }

  if (screen instanceof HTMLCanvasElement) {
    return !!getMediaSize(screen);
  }

  return false;
}

export function sampleMediaFrame(
  screen: Element,
  mediaSize: MediaSize,
  canvas: HTMLCanvasElement
): ImageData | null {
  if (
    !(screen instanceof HTMLVideoElement) &&
    !(screen instanceof HTMLImageElement) &&
    !(screen instanceof HTMLCanvasElement)
  ) {
    return null;
  }

  const sampleScale = Math.min(1, 640 / mediaSize.width, 360 / mediaSize.height);
  const width = Math.max(1, Math.round(mediaSize.width * sampleScale));
  const height = Math.max(1, Math.round(mediaSize.height * sampleScale));
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) return null;

  try {
    context.drawImage(screen, 0, 0, width, height);
    return context.getImageData(0, 0, width, height);
  } catch {
    return null;
  }
}

export function getRenderedMediaRect(
  elementRect: DOMRect,
  mediaSize: MediaSize
): RenderedMediaRect {
  const mediaRatio = mediaSize.width / mediaSize.height;
  const elementRatio = elementRect.width / elementRect.height;

  let width = elementRect.width;
  let height = elementRect.height;
  let offsetX = 0;
  let offsetY = 0;

  if (mediaRatio > elementRatio) {
    height = elementRect.width / mediaRatio;
    offsetY = (elementRect.height - height) / 2;
  } else {
    width = elementRect.height * mediaRatio;
    offsetX = (elementRect.width - width) / 2;
  }

  return {
    left: elementRect.left + offsetX,
    top: elementRect.top + offsetY,
    width,
    height
  };
}

export function getConfiguredFrameContent(
  region: InputRegion,
  mediaSize: MediaSize
): FrameContent | null {
  if (!isValidInputRegion(region)) {
    return null;
  }

  if (!isInputRegionCompatible(region, mediaSize)) {
    return null;
  }

  const scaleX = mediaSize.width / region.frameWidth;
  const scaleY = mediaSize.height / region.frameHeight;
  const content = {
    left: region.left * scaleX,
    top: region.top * scaleY,
    width: region.width * scaleX,
    height: region.height * scaleY
  };

  if (
    content.left < 0 ||
    content.top < 0 ||
    content.width <= 0 ||
    content.height <= 0 ||
    content.left + content.width > mediaSize.width + 0.001 ||
    content.top + content.height > mediaSize.height + 0.001
  ) {
    return null;
  }

  return content;
}

export function isInputRegionCompatible(region: InputRegion, mediaSize: MediaSize) {
  return (
    Math.abs(region.frameWidth / region.frameHeight - mediaSize.width / mediaSize.height) <=
    aspectRatioTolerance
  );
}

export function getCenteredInputRegionByAspectRatio(
  width: number,
  height: number,
  mediaSize: MediaSize
): InputRegion | null {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0) {
    return null;
  }

  const targetRatio = width / height;
  const frameRatio = mediaSize.width / mediaSize.height;
  const regionWidth = Math.round(
    targetRatio < frameRatio ? mediaSize.height * targetRatio : mediaSize.width
  );
  const regionHeight = Math.round(
    targetRatio < frameRatio ? mediaSize.height : mediaSize.width / targetRatio
  );

  return {
    frameWidth: mediaSize.width,
    frameHeight: mediaSize.height,
    left: Math.floor((mediaSize.width - regionWidth) / 2),
    top: Math.floor((mediaSize.height - regionHeight) / 2),
    width: regionWidth,
    height: regionHeight
  };
}

export function isValidInputRegion(region: InputRegion | null | undefined): region is InputRegion {
  if (!region) {
    return false;
  }

  const values = [
    region.frameWidth,
    region.frameHeight,
    region.left,
    region.top,
    region.width,
    region.height
  ];
  if (!values.every((value) => Number.isInteger(value) && Number.isFinite(value))) {
    return false;
  }

  return (
    region.frameWidth > 0 &&
    region.frameHeight > 0 &&
    region.left >= 0 &&
    region.top >= 0 &&
    region.width > 0 &&
    region.height > 0 &&
    region.left + region.width <= region.frameWidth &&
    region.top + region.height <= region.frameHeight
  );
}
