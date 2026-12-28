import { useEffect, useRef } from 'react';
import { Button } from '../../components';
import type { Score } from './Game';
import styles from './GuessTheStatePage.module.css';

interface FinalScoreProps {
  score: Score;
  onPlayAgain: () => void;
  onChangeMode: () => void;
}

export function FinalScore({
  score: { correct, answered },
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
      <p className={styles.finalScore}>
        {correct}/{answered}
      </p>
      <p>
        You named {correct} of {answered}{' '}
        {answered === 1 ? 'state' : 'states'}.
      </p>
      <div className={styles.finalActions}>
        <Button onClick={onPlayAgain}>Play again</Button>
        <Button variant="outline" onClick={onChangeMode}>
          Change mode
        </Button>
      </div>
    </div>
  );
}
