import { useId } from 'react';
import styles from './Toggle.module.css';

interface ToggleProps<Value extends string> {
  /** Read out as the name of the group. */
  label: string;
  options: readonly { value: Value; label: string }[];
  value: Value;
  onChange: (value: Value) => void;
}

/** A switch between a few options, with one always chosen. */
export function Toggle<Value extends string>({
  label,
  options,
  value,
  onChange,
}: ToggleProps<Value>) {
  const name = useId();
  return (
    <div className={styles.toggle} role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <label key={option.value} className={styles.option}>
          <input
            type="radio"
            className={styles.input}
            name={name}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}
