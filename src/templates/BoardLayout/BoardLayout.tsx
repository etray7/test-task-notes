import { memo, type ReactNode } from 'react';
import styles from './BoardLayout.module.css';

export interface BoardLayoutProps {
  readonly toolbar: ReactNode;
  readonly children: ReactNode;
}

const BoardLayoutBase = ({ toolbar, children }: BoardLayoutProps) => (
  <div className={styles.layout}>
    <header className={styles.toolbar}>{toolbar}</header>
    <main className={styles.canvas}>{children}</main>
  </div>
);

export const BoardLayout = memo(BoardLayoutBase);
