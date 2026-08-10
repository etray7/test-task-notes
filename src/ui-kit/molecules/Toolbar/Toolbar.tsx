import { cx } from '@lib/dom';
import { memo, type ReactNode } from 'react';
import { Text } from '../../atoms/Text';
import styles from './Toolbar.module.css';

export interface ToolbarProps {
  readonly label: string;
  readonly children: ReactNode;
}

const ToolbarRootBase = ({ label, children }: ToolbarProps) => (
  <div className={styles.toolbar} role="group" aria-label={label}>
    {children}
  </div>
);

const ToolbarRoot = memo(ToolbarRootBase);

export interface ToolbarGroupProps {
  readonly label?: string;
  readonly children: ReactNode;
}

const ToolbarGroupBase = ({ label, children }: ToolbarGroupProps) => (
  <div className={styles.group}>
    {label && (
      <Text as="span" size="xs" tone="muted" weight="medium" className={cx(styles.groupLabel)}>
        {label}
      </Text>
    )}
    <div className={styles.groupBody}>{children}</div>
  </div>
);

const ToolbarGroup = memo(ToolbarGroupBase);

const ToolbarDividerBase = () => <span className={styles.divider} aria-hidden="true" />;

const ToolbarDivider = memo(ToolbarDividerBase);

const ToolbarSpacerBase = () => <span className={styles.spacer} aria-hidden="true" />;

const ToolbarSpacer = memo(ToolbarSpacerBase);

interface ToolbarCompound extends React.MemoExoticComponent<typeof ToolbarRootBase> {
  readonly Group: typeof ToolbarGroup;
  readonly Divider: typeof ToolbarDivider;
  readonly Spacer: typeof ToolbarSpacer;
}

export const Toolbar: ToolbarCompound = Object.assign(ToolbarRoot, {
  Group: ToolbarGroup,
  Divider: ToolbarDivider,
  Spacer: ToolbarSpacer,
});
