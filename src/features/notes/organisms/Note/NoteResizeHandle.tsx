import { cx } from '@lib/dom';
import { memo } from 'react';
import { HANDLE_LABEL, type ResizeHandle as Handle } from '../../model/handles';
import styles from './Note.module.css';

export interface NoteResizeHandleProps {
  readonly handle: Handle;
}

const NoteResizeHandleBase = ({ handle }: NoteResizeHandleProps) => (
  <span
    className={cx(styles.handle)}
    data-handle={handle}
    role="presentation"
    aria-label={`Resize from the ${HANDLE_LABEL[handle]}`}
  />
);

export const NoteResizeHandle = memo(NoteResizeHandleBase);
