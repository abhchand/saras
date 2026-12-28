import styles from './HintList.module.css';

/** The hints asked for so far. New ones are read out by screen readers. */
export function HintList({ hints }: { hints: readonly string[] }) {
  return (
    <ul className={styles.hints} aria-live="polite">
      {hints.map((hint) => (
        <li key={hint}>{hint}</li>
      ))}
    </ul>
  );
}
