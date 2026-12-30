import { Button } from '../Button/Button';
import styles from './NumberPad.module.css';

const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

interface NumberPadProps {
  onDigit: (digit: string) => void;
  onErase: () => void;
  /** Whether there is a number to submit yet. */
  canSubmit: boolean;
}

/** Big number keys for typing by touch. Put it in a form, which it submits. */
export function NumberPad({ onDigit, onErase, canSubmit }: NumberPadProps) {
  function renderKey(digit: number) {
    return (
      <button
        key={digit}
        type="button"
        className={styles.key}
        onClick={() => onDigit(String(digit))}
      >
        {digit}
      </button>
    );
  }

  return (
    // Pressing a key leaves the focus where it is, so typing still works too.
    <div
      className={styles.pad}
      role="group"
      aria-label="Number pad"
      onMouseDown={(event) => event.preventDefault()}
    >
      {DIGITS.map(renderKey)}
      <button
        type="button"
        className={`${styles.key} ${styles.erase}`}
        aria-label="Erase"
        onClick={onErase}
      >
        <svg viewBox="0 0 32 24" aria-hidden="true">
          <path d="M10 3H27a3 3 0 0 1 3 3V18a3 3 0 0 1 -3 3H10L2 12ZM14.5 8.5L21.5 15.5M21.5 8.5L14.5 15.5" />
        </svg>
      </button>
      {renderKey(0)}
      <Button
        type="submit"
        variant="purple"
        className={styles.submit}
        disabled={!canSubmit}
      >
        Submit
      </Button>
    </div>
  );
}
