import { cx } from '@lib/dom';
import { memo, type ReactNode } from 'react';
import styles from './Stack.module.css';

export type StackDirection = 'row' | 'column';
export type StackGap = '0' | '1' | '2' | '3' | '4' | '5' | '6';
export type StackAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
export type StackJustify = 'start' | 'center' | 'end' | 'between';

export interface StackProps {
  readonly direction?: StackDirection;
  readonly gap?: StackGap;
  readonly align?: StackAlign;
  readonly justify?: StackJustify;
  readonly wrap?: boolean;
  readonly className?: string;
  readonly children: ReactNode;
}

const StackBase = ({
  direction = 'column',
  gap = '3',
  align = 'stretch',
  justify = 'start',
  wrap = false,
  className,
  children,
}: StackProps) => (
  <div
    className={cx(styles.stack, className)}
    data-direction={direction}
    data-gap={gap}
    data-align={align}
    data-justify={justify}
    data-wrap={wrap || undefined}
  >
    {children}
  </div>
);

export const Stack = memo(StackBase);
