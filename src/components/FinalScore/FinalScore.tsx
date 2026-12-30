import { useEffect, useRef } from 'react';
import { Button } from '../Button/Button';
import styles from './FinalScore.module.css';

export interface Score {
  correct: number;
  answered: number;
}

interface FinalScoreProps {
  score: Score;
  /** What the player was naming, such as "state", if they named things. */
  noun?: string;
  onPlayAgain: () => void;
  onChangeMode: () => void;
}

/** The screen after a game. */
export function FinalScore({
  score: { correct, answered },
  noun,
  onPlayAgain,
  onChangeMode,
}: FinalScoreProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className={styles.final}>
      <h2 ref={headingRef} tabIndex={-1}>
        Great work!
      </h2>
      <p className={styles.score}>
        {correct}/{answered}
      </p>
      <p>
        {noun
          ? `You named ${correct} of ${answered} ${answered === 1 ? noun : `${noun}s`}.`
          : `You got ${correct} of ${answered} right.`}
      </p>
      <div className={styles.actions}>
        <Button onClick={onPlayAgain}>Play again</Button>
        <Button variant="outline" onClick={onChangeMode}>
          Change mode
        </Button>
      </div>
    </div>
  );
}
