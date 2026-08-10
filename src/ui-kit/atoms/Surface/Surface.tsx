import { cx } from '@lib/dom';
import { memo, type ReactNode } from 'react';
import styles from './Surface.module.css';

export type SurfaceElevation = 'flat' | 'raised' | 'floating';
export type SurfacePadding = '0' | '2' | '3' | '4' | '5';

export interface SurfaceProps {
  readonly as?: 'div' | 'section' | 'aside' | 'header' | 'footer';
  readonly elevation?: SurfaceElevation;
  readonly padding?: SurfacePadding;
  readonly className?: string;
  readonly children: ReactNode;
}

const SurfaceBase = ({
  as: Tag = 'div',
  elevation = 'raised',
  padding = '4',
  className,
  children,
}: SurfaceProps) => (
  <Tag
    className={cx(styles.surface, className)}
    data-elevation={elevation}
    data-padding={padding}
  >
    {children}
  </Tag>
);

export const Surface = memo(SurfaceBase);
