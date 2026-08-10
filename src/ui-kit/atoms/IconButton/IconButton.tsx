import { memo, type ReactNode } from 'react';
import styles from './IconButton.module.css';

export type IconButtonTone = 'neutral' | 'danger' | 'onNote';

export interface IconButtonProps {
  readonly label: string;
  readonly tone?: IconButtonTone;
  readonly disabled?: boolean;
  readonly onClick?: () => void;
  readonly children: ReactNode;
}

const IconButtonBase = ({
  label,
  tone = 'neutral',
  disabled = false,
  onClick,
  children,
}: IconButtonProps) => (
  <button
    type="button"
    className={styles.iconButton}
    data-tone={tone}
    title={label}
    aria-label={label}
    disabled={disabled}
    onClick={onClick}
  >
    <span aria-hidden="true">{children}</span>
  </button>
);

export const IconButton = memo(IconButtonBase);
