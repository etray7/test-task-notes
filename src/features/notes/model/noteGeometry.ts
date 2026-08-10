import {
  clamp,
  clampSize,
  rectBottom,
  rectFromPoints,
  rectOf,
  rectOrigin,
  rectRight,
  rectSize,
  type Point,
  type Rect,
  type Size,
  type SizeLimits,
  type Vector,
} from '@lib/geometry';
import type { ResizeHandle } from './handles';

export const containRect = (rect: Rect, bounds: Size): Rect => {
  const furthestX = bounds.width - rect.width;
  const furthestY = bounds.height - rect.height;

  return {
    x: clamp(rect.x, 0, furthestX),
    y: clamp(rect.y, 0, furthestY),
    width: rect.width,
    height: rect.height,
  };
};

export const translateRect = (start: Rect, delta: Vector, bounds: Size): Rect =>
  containRect({ ...start, x: start.x + delta.x, y: start.y + delta.y }, bounds);

export const resizeRect = (
  start: Rect,
  delta: Vector,
  handle: ResizeHandle,
  limits: SizeLimits,
  bounds: Size,
): Rect => {
  const movesLeftEdge = handle.includes('w');
  const movesRightEdge = handle.includes('e');
  const movesTopEdge = handle.includes('n');
  const movesBottomEdge = handle.includes('s');

  let left = start.x;
  let top = start.y;
  let right = rectRight(start);
  let bottom = rectBottom(start);

  if (movesLeftEdge) {
    const draggedLeft = start.x + delta.x;
    const leftAtMaxWidth = Math.max(0, right - limits.max.width);
    const leftAtMinWidth = right - limits.min.width;
    left = clamp(draggedLeft, leftAtMaxWidth, leftAtMinWidth);
  }

  if (movesRightEdge) {
    const draggedRight = right + delta.x;
    const rightAtMinWidth = left + limits.min.width;
    const rightAtMaxWidth = Math.min(bounds.width, left + limits.max.width);
    right = clamp(draggedRight, rightAtMinWidth, rightAtMaxWidth);
  }

  if (movesTopEdge) {
    const draggedTop = start.y + delta.y;
    const topAtMaxHeight = Math.max(0, bottom - limits.max.height);
    const topAtMinHeight = bottom - limits.min.height;
    top = clamp(draggedTop, topAtMaxHeight, topAtMinHeight);
  }

  if (movesBottomEdge) {
    const draggedBottom = bottom + delta.y;
    const bottomAtMinHeight = top + limits.min.height;
    const bottomAtMaxHeight = Math.min(bounds.height, top + limits.max.height);
    bottom = clamp(draggedBottom, bottomAtMinHeight, bottomAtMaxHeight);
  }

  return { x: left, y: top, width: right - left, height: bottom - top };
};

export const placeRect = (origin: Point, size: Size, bounds: Size): Rect =>
  containRect(rectOf(origin, clampSize(size, { min: size, max: bounds })), bounds);

export const draftRect = (
  origin: Point,
  pointer: Point,
  limits: SizeLimits,
  bounds: Size,
): Rect => {
  const drawn = rectFromPoints(origin, pointer);
  const grown = clampSize(rectSize(drawn), limits);
  return containRect(rectOf(rectOrigin(drawn), grown), bounds);
};
