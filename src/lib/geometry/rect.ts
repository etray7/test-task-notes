import type { Point } from './point';
import type { Size } from './size';

export interface Rect extends Point, Size {}

export const rectRight = (rect: Rect): number => rect.x + rect.width;
export const rectBottom = (rect: Rect): number => rect.y + rect.height;

export const rectOf = (origin: Point, size: Size): Rect => ({
  x: origin.x,
  y: origin.y,
  width: size.width,
  height: size.height,
});

export const rectSize = (rect: Rect): Size => ({ width: rect.width, height: rect.height });

export const rectOrigin = (rect: Rect): Point => ({ x: rect.x, y: rect.y });

export const rectFromPoints = (a: Point, b: Point): Rect => ({
  x: Math.min(a.x, b.x),
  y: Math.min(a.y, b.y),
  width: Math.abs(a.x - b.x),
  height: Math.abs(a.y - b.y),
});

export const rectContainsPoint = (rect: Rect, point: Point): boolean =>
  point.x >= rect.x &&
  point.x <= rectRight(rect) &&
  point.y >= rect.y &&
  point.y <= rectBottom(rect);

export const rectsIntersect = (a: Rect, b: Rect): boolean =>
  a.x < rectRight(b) && b.x < rectRight(a) && a.y < rectBottom(b) && b.y < rectBottom(a);

export const roundRect = (rect: Rect): Rect => ({
  x: Math.round(rect.x),
  y: Math.round(rect.y),
  width: Math.round(rect.width),
  height: Math.round(rect.height),
});

export const rectsEqual = (a: Rect, b: Rect): boolean =>
  a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
