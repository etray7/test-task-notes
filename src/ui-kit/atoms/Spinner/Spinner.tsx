import { memo } from 'react';
import { VisuallyHidden } from '../VisuallyHidden';
import styles from './Spinner.module.css';

export interface SpinnerProps {
  readonly label?: string;
}

const SpinnerBase = ({ label = 'Loading' }: SpinnerProps) => (
  <span className={styles.spinner} role="status">
    <VisuallyHidden>{label}</VisuallyHidden>
  </span>
);

export const Spinner = memo(SpinnerBase);
