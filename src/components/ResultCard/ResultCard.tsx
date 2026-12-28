import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import styles from './ResultCard.module.css';

const CORRECT_MESSAGES = ['You got it!', 'Nice work!', 'That’s right!'];
const WRONG_MESSAGES = [
  'You’ll get it next time!',
  'Good try!',
  'Keep going, you’re learning!',
];

function pickMessage(messages: string[]) {
  return messages[Math.floor(Math.random() * messages.length)];
}

interface ResultCardProps {
  isCorrect: boolean;
  /** A sentence giving the right answer. */
  answer: ReactNode;
  nextLabel: string;
  onNext: () => void;
}

/** Shows whether a guess was right, with a kind message and the answer. */
export function ResultCard({
  isCorrect,
  answer,
  nextLabel,
  onNext,
}: ResultCardProps) {
  const [message] = useState(() =>
    pickMessage(isCorrect ? CORRECT_MESSAGES : WRONG_MESSAGES),
  );
  const nextRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    nextRef.current?.focus();
  }, []);

  return (
    <div className={styles.result}>
      <svg
        className={isCorrect ? styles.correct : styles.wrong}
        viewBox="0 0 36 36"
        role="img"
        aria-label={isCorrect ? 'Correct' : 'Not quite'}
      >
        <circle cx="18" cy="18" r="18" />
        <path d={isCorrect ? 'M10 18.5L16 24.5L26.5 12.5' : 'M12 12L24 24M24 12L12 24'} />
      </svg>
      <div id="guess-result">
        <h2>{message}</h2>
        <p>{answer}</p>
      </div>
      <Button
        ref={nextRef}
        variant="purple"
        aria-describedby="guess-result"
        onClick={onNext}
        onKeyDown={(event) => {
          // Holding Enter after typing an answer shouldn't skip the result.
          if (event.repeat) event.preventDefault();
        }}
      >
        {nextLabel}
      </Button>
    </div>
  );
}
