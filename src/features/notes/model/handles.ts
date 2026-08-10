export const RESIZE_HANDLES = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'] as const;

export type ResizeHandle = (typeof RESIZE_HANDLES)[number];

export const HANDLE_CURSOR: Readonly<Record<ResizeHandle, string>> = {
  n: 'ns-resize',
  s: 'ns-resize',
  e: 'ew-resize',
  w: 'ew-resize',
  ne: 'nesw-resize',
  sw: 'nesw-resize',
  nw: 'nwse-resize',
  se: 'nwse-resize',
};

export const HANDLE_LABEL: Readonly<Record<ResizeHandle, string>> = {
  n: 'top edge',
  s: 'bottom edge',
  e: 'right edge',
  w: 'left edge',
  ne: 'top right corner',
  nw: 'top left corner',
  se: 'bottom right corner',
  sw: 'bottom left corner',
};

export const isCornerHandle = (handle: ResizeHandle): boolean => handle.length === 2;

export const isResizeHandle = (value: string | undefined): value is ResizeHandle =>
  value !== undefined && (RESIZE_HANDLES as readonly string[]).includes(value);
