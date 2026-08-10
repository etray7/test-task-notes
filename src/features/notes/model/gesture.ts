import {
  rectContainsPoint,
  roundRect,
  squareLock,
  type Point,
  type Rect,
  type Size,
} from '@lib/geometry';
import { assertNever } from '@lib/types';
import { isCornerHandle, type ResizeHandle } from './handles';
import type { NoteColor, NoteId } from './note';
import { noteLimits } from './noteConstraints';
import { draftRect, placeRect, resizeRect, translateRect } from './noteGeometry';

export type Gesture =
  | { readonly kind: 'create'; readonly color: NoteColor; readonly presetSize: Size }
  | { readonly kind: 'move'; readonly id: NoteId; readonly start: Rect }
  | {
      readonly kind: 'resize';
      readonly id: NoteId;
      readonly start: Rect;
      readonly handle: ResizeHandle;
    };

export interface DragState {
  readonly origin: Point;
  readonly point: Point;
  readonly moved: boolean;
  readonly keepAspect: boolean;
}

export type GestureResult =
  | { readonly type: 'none' }
  | { readonly type: 'create'; readonly rect: Rect; readonly color: NoteColor }
  | { readonly type: 'commit'; readonly id: NoteId; readonly rect: Rect }
  | { readonly type: 'delete'; readonly id: NoteId };

export const isOverTrash = (point: Point, trash: Rect | null): boolean =>
  trash !== null && rectContainsPoint(trash, point);

export const previewRect = (gesture: Gesture, drag: DragState, bounds: Size): Rect => {
  const limits = noteLimits(bounds);
  const delta = { x: drag.point.x - drag.origin.x, y: drag.point.y - drag.origin.y };

  switch (gesture.kind) {
    case 'create':
      return drag.moved
        ? draftRect(drag.origin, drag.point, limits, bounds)
        : placeRect(drag.origin, gesture.presetSize, bounds);
    case 'move':
      return translateRect(gesture.start, delta, bounds);
    case 'resize':
      return resizeRect(
        gesture.start,
        drag.keepAspect && isCornerHandle(gesture.handle) ? squareLock(delta) : delta,
        gesture.handle,
        limits,
        bounds,
      );
    default:
      return assertNever(gesture);
  }
};

export const resolveGesture = (
  gesture: Gesture,
  drag: DragState,
  bounds: Size,
  trash: Rect | null,
): GestureResult => {
  const rect = roundRect(previewRect(gesture, drag, bounds));

  switch (gesture.kind) {
    case 'create':
      return { type: 'create', rect, color: gesture.color };
    case 'move':
      if (!drag.moved) {
        return { type: 'none' };
      }
      return isOverTrash(drag.point, trash)
        ? { type: 'delete', id: gesture.id }
        : { type: 'commit', id: gesture.id, rect };
    case 'resize':
      return drag.moved ? { type: 'commit', id: gesture.id, rect } : { type: 'none' };
    default:
      return assertNever(gesture);
  }
};
