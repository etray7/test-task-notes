export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), Math.max(min, max));

export const roundTo = (value: number, step = 1): number => Math.round(value / step) * step;
