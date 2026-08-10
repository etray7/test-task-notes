import { cx } from '@lib/dom';
import { memo } from 'react';
import type { IconProps } from './iconProps';
import styles from './Icon.module.css';

const BinIconBase = ({ size = 20, className }: IconProps) => (
  <svg
    className={cx(styles.icon, className)}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <g data-part="lid">
      <rect x="9.5" y="2.5" width="5" height="2.5" rx="1" />
      <rect x="4" y="5.5" width="16" height="2.5" rx="1" />
    </g>
    <rect x="6.5" y="9.5" width="11" height="12" rx="1.5" />
  </svg>
);

export const BinIcon = memo(BinIconBase);
