import { memo, useId, type ChangeEvent } from 'react';
import styles from './NumberField.module.css';

export interface NumberFieldProps {
  readonly label: string;
  readonly value: number;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
  readonly onValueChange: (value: number) => void;
}

const NumberFieldBase = ({
  label,
  value,
  min,
  max,
  step = 1,
  onValueChange,
}: NumberFieldProps) => {
  const inputId = useId();

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const parsed = Number.parseInt(event.target.value, 10);
    onValueChange(Number.isNaN(parsed) ? 0 : parsed);
  };

  return (
    <span className={styles.field}>
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>
      <input
        id={inputId}
        className={styles.input}
        type="number"
        inputMode="numeric"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={handleChange}
      />
    </span>
  );
};

export const NumberField = memo(NumberFieldBase);
