import { cx } from '@lib/dom';
import { memo } from 'react';
import { Button } from '../../atoms/Button';
import { Stack } from '../../atoms/Stack';
import { Surface } from '../../atoms/Surface';
import { Text } from '../../atoms/Text';
import styles from './ErrorPanel.module.css';

export interface ErrorPanelProps {
  readonly title: string;
  readonly message: string;
  readonly retryLabel?: string;
  readonly onRetry?: () => void;
}

const ErrorPanelBase = ({ title, message, retryLabel = 'Try again', onRetry }: ErrorPanelProps) => (
  <Surface elevation="raised" padding="5" className={cx(styles.panel)}>
    <Stack gap="3" align="start">
      <Text as="h2" size="lg" weight="bold" tone="strong">
        {title}
      </Text>
      <Text tone="muted">{message}</Text>
      {onRetry && (
        <Button variant="primary" onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </Stack>
  </Surface>
);

export const ErrorPanel = memo(ErrorPanelBase);
