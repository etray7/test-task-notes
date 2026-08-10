import { memo } from 'react';
import { Swatch } from '../../atoms/Swatch';
import styles from './SwatchPicker.module.css';

export interface SwatchOption<TValue extends string> {
  readonly value: TValue;
  readonly label: string;
  readonly color: string;
}

export interface SwatchPickerProps<TValue extends string> {
  readonly legend: string;
  readonly value: TValue;
  readonly options: readonly SwatchOption<TValue>[];
  readonly onChange: (value: TValue) => void;
}

const SwatchPickerBase = <TValue extends string,>({
  legend,
  value,
  options,
  onChange,
}: SwatchPickerProps<TValue>) => (
  <div className={styles.picker} role="radiogroup" aria-label={legend}>
    {options.map((option) => (
      <Swatch
        key={option.value}
        label={option.label}
        color={option.color}
        selected={option.value === value}
        onSelect={() => {
          onChange(option.value);
        }}
      />
    ))}
  </div>
);

export const SwatchPicker = memo(SwatchPickerBase) as typeof SwatchPickerBase;
