import { cx } from '@lib/dom';
import { Icon } from '@ui-kit/atoms/Icon';
import { Text } from '@ui-kit/atoms/Text';
import { memo } from 'react';
import { useBoardMetrics } from '../../board/BoardMetricsContext';
import styles from './TrashZone.module.css';

const TrashZoneBase = () => {
  const { registerTrash } = useBoardMetrics();

  return (
    <div ref={registerTrash} className={cx(styles.trash)} data-state="idle">
      <Icon.Bin size={28} className={cx(styles.bin)} />
      <Text as="span" size="xs" weight="medium" className={cx(styles.caption)}>
        Drop to delete
      </Text>
    </div>
  );
};

export const TrashZone = memo(TrashZoneBase);
