import { clamp } from './clamp';

export interface Size {
  readonly width: number;
  readonly height: number;
}

export interface SizeLimits {
  readonly min: Size;
  readonly max: Size;
}

export const clampSize = (size: Size, limits: SizeLimits): Size => ({
  width: clamp(size.width, limits.min.width, limits.max.width),
  height: clamp(size.height, limits.min.height, limits.max.height),
});

export const fitsWithin = (size: Size, container: Size): boolean =>
  size.width <= container.width && size.height <= container.height;
