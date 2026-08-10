import { memo, type ChangeEvent, type KeyboardEvent, type Ref } from 'react';
import styles from './AutoGrowTextArea.module.css';

export interface AutoGrowTextAreaProps {
  readonly ref?: Ref<HTMLTextAreaElement>;
  readonly label: string;
  readonly defaultValue: string;
  readonly placeholder?: string;
  readonly readOnly?: boolean;
  readonly onValueChange: (value: string) => void;
  readonly onBlur?: () => void;
  readonly onKeyDown?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
}

const AutoGrowTextAreaBase = ({
  ref,
  label,
  defaultValue,
  placeholder,
  readOnly = false,
  onValueChange,
  onBlur,
  onKeyDown,
}: AutoGrowTextAreaProps) => {
  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>): void => {
    onValueChange(event.target.value);
  };

  return (
    <textarea
      ref={ref}
      className={styles.textArea}
      aria-label={label}
      defaultValue={defaultValue}
      placeholder={placeholder}
      readOnly={readOnly}
      spellCheck={false}
      onChange={handleChange}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
    />
  );
};

export const AutoGrowTextArea = memo(AutoGrowTextAreaBase);
