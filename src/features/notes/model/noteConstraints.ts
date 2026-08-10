import type { Point, Size, SizeLimits } from '@lib/geometry';

export const NOTE_MIN_SIZE: Size = { width: 120, height: 100 };

export const NEW_NOTE_ORIGIN: Point = { x: 48, y: 48 };

export const NUDGE_STEP = 1;
export const NUDGE_STEP_LARGE = 10;

export const noteLimits = (bounds: Size): SizeLimits => ({
  min: NOTE_MIN_SIZE,
  max: {
    width: Math.max(NOTE_MIN_SIZE.width, bounds.width),
    height: Math.max(NOTE_MIN_SIZE.height, bounds.height),
  },
});
