import { memo, type ReactNode } from 'react';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md';

export interface ButtonProps {
  readonly type?: 'button' | 'submit';
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly disabled?: boolean;
  readonly onClick?: () => void;
  readonly children: ReactNode;
}

const ButtonBase = ({
  type = 'button',
  variant = 'secondary',
  size = 'md',
  disabled = false,
  onClick,
  children,
}: ButtonProps) => (
  <button
    type={type}
    className={styles.button}
    data-variant={variant}
    data-size={size}
    disabled={disabled}
    onClick={onClick}
  >
    {children}
  </button>
);

export const Button = memo(ButtonBase);
