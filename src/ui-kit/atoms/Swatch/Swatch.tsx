import type { StyleWithVars } from '@lib/dom';
import { memo } from 'react';
import styles from './Swatch.module.css';

export interface SwatchProps {
  readonly label: string;
  readonly color: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}

const SwatchBase = ({ label, color, selected, onSelect }: SwatchProps) => {
  const style: StyleWithVars = { '--swatch-color': color };

  return (
    <button
      type="button"
      className={styles.swatch}
      style={style}
      role="radio"
      aria-checked={selected}
      aria-label={label}
      title={label}
      onClick={onSelect}
    />
  );
};

export const Swatch = memo(SwatchBase);
