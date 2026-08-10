import { memo } from 'react';
import styles from './SegmentedControl.module.css';

export interface SegmentOption<TValue extends string> {
  readonly value: TValue;
  readonly label: string;
  readonly title?: string;
}

export interface SegmentedControlProps<TValue extends string> {
  readonly legend: string;
  readonly value: TValue;
  readonly options: readonly SegmentOption<TValue>[];
  readonly onChange: (value: TValue) => void;
}

const SegmentedControlBase = <TValue extends string,>({
  legend,
  value,
  options,
  onChange,
}: SegmentedControlProps<TValue>) => (
  <div className={styles.group} role="radiogroup" aria-label={legend}>
    {options.map((option) => (
      <button
        key={option.value}
        type="button"
        className={styles.segment}
        role="radio"
        aria-checked={option.value === value}
        title={option.title ?? option.label}
        onClick={() => {
          onChange(option.value);
        }}
      >
        {option.label}
      </button>
    ))}
  </div>
);

export const SegmentedControl = memo(SegmentedControlBase) as typeof SegmentedControlBase;
