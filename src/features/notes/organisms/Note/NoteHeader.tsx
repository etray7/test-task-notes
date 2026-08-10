import { cx } from '@lib/dom';
import { memo, type ReactNode } from 'react';
import styles from './Note.module.css';

export interface NoteHeaderProps {
  readonly children?: ReactNode;
}

const NoteHeaderBase = ({ children }: NoteHeaderProps) => (
  <header className={cx(styles.header)} data-drag-handle="true">
    <div className={cx(styles.headerActions)}>{children}</div>
  </header>
);

export const NoteHeader = memo(NoteHeaderBase);
