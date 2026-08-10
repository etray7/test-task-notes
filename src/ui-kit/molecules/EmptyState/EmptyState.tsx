import { cx } from '@lib/dom';
import { memo, type ReactNode } from 'react';
import { Stack } from '../../atoms/Stack';
import { Text } from '../../atoms/Text';
import styles from './EmptyState.module.css';

export interface EmptyStateProps {
  readonly title: string;
  readonly description: string;
  readonly action?: ReactNode;
  readonly className?: string;
}

const EmptyStateBase = ({ title, description, action, className }: EmptyStateProps) => (
  <div className={cx(styles.emptyState, className)}>
    <Stack gap="2" align="center">
      <Text as="h2" size="lg" weight="bold" tone="strong">
        {title}
      </Text>
      <Text tone="muted">{description}</Text>
      {action}
    </Stack>
  </div>
);

export const EmptyState = memo(EmptyStateBase);
