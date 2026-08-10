import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from 'react';
import type { Point } from '../geometry';

const DRAG_THRESHOLD = 3;
const DRAGGING_CLASS = 'is-dragging';

export interface DragInput {
  readonly origin: Point;
  readonly point: Point;
  readonly moved: boolean;
  readonly keepAspect: boolean;
}

export interface DragCallbacks<TGesture> {
  readonly onStart: (event: ReactPointerEvent<HTMLElement>, origin: Point) => TGesture | null;
  readonly onMove: (gesture: TGesture, drag: DragInput) => void;
  readonly onEnd: (gesture: TGesture, drag: DragInput) => void;
  readonly onCancel: () => void;
}

export interface DragProps {
  readonly onPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
  readonly onPointerMove: (event: ReactPointerEvent<HTMLElement>) => void;
  readonly onPointerUp: (event: ReactPointerEvent<HTMLElement>) => void;
  readonly onPointerCancel: () => void;
}

interface ActiveDrag<TGesture> {
  readonly gesture: TGesture;
  readonly pointerId: number;
  readonly origin: Point;
  readonly boardOrigin: Point;
}

const toPoint = (event: { clientX: number; clientY: number }, boardOrigin: Point): Point => ({
  x: event.clientX - boardOrigin.x,
  y: event.clientY - boardOrigin.y,
});

const travelled = (origin: Point, point: Point): boolean =>
  Math.abs(point.x - origin.x) >= DRAG_THRESHOLD ||
  Math.abs(point.y - origin.y) >= DRAG_THRESHOLD;

export const usePointerDrag = <TGesture,>(
  boardRef: RefObject<HTMLElement | null>,
  callbacks: DragCallbacks<TGesture>,
): DragProps => {
  const latest = useRef(callbacks);
  const active = useRef<ActiveDrag<TGesture> | null>(null);

  useEffect(() => {
    latest.current = callbacks;
  });

  const stop = useCallback((): ActiveDrag<TGesture> | null => {
    const drag = active.current;
    active.current = null;
    document.body.classList.remove(DRAGGING_CLASS);
    return drag;
  }, []);

  const cancel = useCallback((): void => {
    if (stop() !== null) {
      latest.current.onCancel();
    }
  }, [stop]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape' && active.current !== null) {
        event.preventDefault();
        cancel();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [cancel]);

  useEffect(
    () => () => {
      stop();
    },
    [stop],
  );

  return useMemo<DragProps>(
    () => ({
      onPointerDown: (event) => {
        const board = boardRef.current;
        if (active.current !== null || board === null || event.button !== 0 || !event.isPrimary) {
          return;
        }

        const boardRect = board.getBoundingClientRect();
        const boardOrigin = { x: boardRect.left, y: boardRect.top };
        const origin = toPoint(event, boardOrigin);
        const gesture = latest.current.onStart(event, origin);

        if (gesture === null) {
          return;
        }

        event.currentTarget.setPointerCapture(event.pointerId);
        active.current = { gesture, pointerId: event.pointerId, origin, boardOrigin };
        document.body.classList.add(DRAGGING_CLASS);
      },

      onPointerMove: (event) => {
        const drag = active.current;
        if (event.pointerId !== drag?.pointerId) {
          return;
        }

        latest.current.onMove(drag.gesture, {
          origin: drag.origin,
          point: toPoint(event, drag.boardOrigin),
          moved: true,
          keepAspect: event.shiftKey,
        });
      },

      onPointerUp: (event) => {
        const drag = active.current;
        if (event.pointerId !== drag?.pointerId) {
          return;
        }

        const point = toPoint(event, drag.boardOrigin);
        stop();
        latest.current.onEnd(drag.gesture, {
          origin: drag.origin,
          point,
          moved: travelled(drag.origin, point),
          keepAspect: event.shiftKey,
        });
      },

      onPointerCancel: cancel,
    }),
    [boardRef, cancel, stop],
  );
};
