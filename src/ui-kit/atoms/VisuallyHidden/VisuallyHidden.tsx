import { memo, type ReactNode } from 'react';
import styles from './VisuallyHidden.module.css';

export interface VisuallyHiddenProps {
  readonly children: ReactNode;
}

const VisuallyHiddenBase = ({ children }: VisuallyHiddenProps) => (
  <span className={styles.visuallyHidden}>{children}</span>
);

export const VisuallyHidden = memo(VisuallyHiddenBase);
