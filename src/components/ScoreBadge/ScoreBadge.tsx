import styles from './ScoreBadge.module.css';

interface ScoreBadgeProps {
  correct: number;
  answered: number;
}

/** A running score, such as "2/4" for 2 right out of 4 answered. */
export function ScoreBadge({ correct, answered }: ScoreBadgeProps) {
  return (
    <span
      className={styles.score}
      role="img"
      aria-label={`Score: ${correct} right out of ${answered}`}
    >
      {correct}/{answered}
    </span>
  );
}
