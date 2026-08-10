import type { Rect, Size } from '@lib/geometry';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { BoardMetrics } from './BoardMetricsContext';

const EMPTY_BOUNDS: Size = { width: 0, height: 0 };

export const useBoardMetricsValue = (): BoardMetrics => {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const trashRef = useRef<HTMLElement | null>(null);

  const [bounds, setBounds] = useState<Size>(EMPTY_BOUNDS);
  const [trash, setTrash] = useState<Rect | null>(null);

  const measure = useCallback((): void => {
    const board = boardRef.current;
    if (board === null) {
      return;
    }

    const boardRect = board.getBoundingClientRect();
    setBounds((previous) =>
      previous.width === boardRect.width && previous.height === boardRect.height
        ? previous
        : { width: boardRect.width, height: boardRect.height },
    );

    const trashElement = trashRef.current;
    if (trashElement === null) {
      setTrash(null);
      return;
    }

    const trashRect = trashElement.getBoundingClientRect();
    const next: Rect = {
      x: trashRect.left - boardRect.left,
      y: trashRect.top - boardRect.top,
      width: trashRect.width,
      height: trashRect.height,
    };
    setTrash((previous) =>
      previous !== null &&
      previous.x === next.x &&
      previous.y === next.y &&
      previous.width === next.width &&
      previous.height === next.height
        ? previous
        : next,
    );
  }, []);

  const registerTrash = useCallback(
    (element: HTMLElement | null): void => {
      trashRef.current = element;
      measure();
    },
    [measure],
  );

  const setTrashState = useCallback((state: 'idle' | 'active' | 'armed'): void => {
    const element = trashRef.current;
    if (element !== null && element.dataset.state !== state) {
      element.dataset.state = state;
    }
  }, []);

  useEffect(() => {
    measure();

    const board = boardRef.current;
    if (board === null) {
      return undefined;
    }

    const observer = new ResizeObserver(measure);
    observer.observe(board);
    return () => {
      observer.disconnect();
    };
  }, [measure]);

  return useMemo<BoardMetrics>(
    () => ({ boardRef, bounds, trash, registerTrash, setTrashState }),
    [bounds, trash, registerTrash, setTrashState],
  );
};
