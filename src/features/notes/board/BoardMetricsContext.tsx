import type { Rect, Size } from '@lib/geometry';
import { createStrictContext } from '@lib/react';
import type { RefObject } from 'react';

export interface BoardMetrics {
  readonly boardRef: RefObject<HTMLDivElement | null>;
  readonly bounds: Size;
  readonly trash: Rect | null;
  readonly registerTrash: (element: HTMLElement | null) => void;
  readonly setTrashState: (state: 'idle' | 'active' | 'armed') => void;
}

const [BoardMetricsContext, useBoardMetrics] = createStrictContext<BoardMetrics>('BoardMetrics');

export { BoardMetricsContext, useBoardMetrics };
