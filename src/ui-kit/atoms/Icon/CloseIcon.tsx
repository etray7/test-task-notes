import { cx } from '@lib/dom';
import { memo } from 'react';
import type { IconProps } from './iconProps';
import styles from './Icon.module.css';

const CloseIconBase = ({ size = 20, className }: IconProps) => (
  <svg
    className={cx(styles.icon, className)}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    aria-hidden="true"
    focusable="false"
  >
    <line x1="7" y1="7" x2="17" y2="17" />
    <line x1="17" y1="7" x2="7" y2="17" />
  </svg>
);

export const CloseIcon = memo(CloseIconBase);
