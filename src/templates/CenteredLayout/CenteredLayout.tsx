import { memo, type ReactNode } from 'react';
import styles from './CenteredLayout.module.css';

export interface CenteredLayoutProps {
  readonly children: ReactNode;
}

const CenteredLayoutBase = ({ children }: CenteredLayoutProps) => (
  <main className={styles.layout}>{children}</main>
);

export const CenteredLayout = memo(CenteredLayoutBase);
