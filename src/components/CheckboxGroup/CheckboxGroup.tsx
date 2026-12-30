import { useId, useState } from 'react';
import styles from './CheckboxGroup.module.css';

interface CheckboxGroupProps<Value extends string> {
  /** The question that the checkboxes answer, shown above them. */
  label: string;
  options: readonly { value: Value; label: string }[];
  /** What is checked now. This needs at least one value. */
  values: readonly Value[];
  onChange: (values: Value[]) => void;
}

/** Checkboxes for picking any of a few options. The last one can't be cleared. */
export function CheckboxGroup<Value extends string>({
  label,
  options,
  values,
  onChange,
}: CheckboxGroupProps<Value>) {
  const labelId = useId();
  const [triedToClear, setTriedToClear] = useState(false);

  function toggle(value: Value) {
    const isLast = values.length === 1 && values[0] === value;
    setTriedToClear(isLast);
    if (isLast) return;
    onChange(
      options
        .map((option) => option.value)
        .filter((other) => values.includes(other) !== (other === value)),
    );
  }

  return (
    <div className={styles.group} role="group" aria-labelledby={labelId}>
      <h2 id={labelId}>{label}</h2>
      <div className={styles.options}>
        {options.map((option) => (
          <label key={option.value} className={styles.option}>
            <input
              type="checkbox"
              className={styles.input}
              checked={values.includes(option.value)}
              onChange={() => toggle(option.value)}
            />
            <svg className={styles.box} viewBox="0 0 28 28" aria-hidden="true">
              <rect x="1.5" y="1.5" width="25" height="25" rx="7" />
              <path d="M8 14.5L12.5 19L20.5 9.5" />
            </svg>
            {option.label}
          </label>
        ))}
      </div>
      <p className={styles.note} aria-live="polite">
        {triedToClear ? 'Keep at least one checked.' : 'Pick one or more.'}
      </p>
    </div>
  );
}
