import { cx } from '@lib/dom';
import { memo, type ElementType, type ReactNode } from 'react';
import styles from './Text.module.css';

export type TextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type TextTone = 'default' | 'muted' | 'strong' | 'danger' | 'inverse';
export type TextWeight = 'regular' | 'medium' | 'bold';

export interface TextProps {
  readonly as?: ElementType;
  readonly size?: TextSize;
  readonly tone?: TextTone;
  readonly weight?: TextWeight;
  readonly id?: string;
  readonly className?: string;
  readonly children: ReactNode;
}

const TextBase = ({
  as: Tag = 'p',
  size = 'md',
  tone = 'default',
  weight = 'regular',
  id,
  className,
  children,
}: TextProps) => (
  <Tag
    id={id}
    className={cx(styles.text, className)}
    data-size={size}
    data-tone={tone}
    data-weight={weight}
  >
    {children}
  </Tag>
);

export const Text = memo(TextBase);
