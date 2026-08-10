import { cx, setCssVars } from '@lib/dom';
import type { Rect } from '@lib/geometry';
import { memo, type Ref } from 'react';
import type { NoteColor } from '../../model/note';
import styles from './CreationGhost.module.css';

export interface CreationGhostProps {
  readonly ref?: Ref<HTMLDivElement>;
}

const CreationGhostBase = ({ ref }: CreationGhostProps) => (
  <div ref={ref} className={cx(styles.ghost)} data-visible="false" aria-hidden="true" />
);

export const CreationGhost = memo(CreationGhostBase);

export const showGhost = (
  element: HTMLDivElement | null,
  rect: Rect,
  color: NoteColor,
): void => {
  if (element === null) {
    return;
  }

  setCssVars(element, {
    '--ghost-x': `${rect.x}px`,
    '--ghost-y': `${rect.y}px`,
    '--ghost-w': `${rect.width}px`,
    '--ghost-h': `${rect.height}px`,
  });
  element.dataset.visible = 'true';
  element.dataset.color = color;
  element.dataset.size = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
};

export const hideGhost = (element: HTMLDivElement | null): void => {
  if (element === null) {
    return;
  }

  element.dataset.visible = 'false';
};
