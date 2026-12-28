import { useEffect, useRef, useState } from 'react';
import { Button, FlipCard, ScoreBadge } from '../../components';
import { usStateNames } from '../../data/usStates';
import { isCloseEnough } from '../../lib/matchName';
import styles from './GuessTheStatePage.module.css';
import type { Mode } from './ModePicker';
import { QuestionCard } from './QuestionCard';
import { createQuestions } from './questions';
import { ResultCard } from './ResultCard';

export interface Score {
  correct: number;
  answered: number;
}

interface GameProps {
  mode: Mode;
  onFinish: (score: Score) => void;
}

export function Game({ mode, onFinish }: GameProps) {
  const [questions] = useState(createQuestions);
  /** Whether each guess so far was right, oldest first. */
  const [results, setResults] = useState<boolean[]>([]);
  const [index, setIndex] = useState(0);
  const progressRef = useRef<HTMLParagraphElement>(null);

  // Start each question at the top, for keyboards, screen readers and phones.
  useEffect(() => {
    progressRef.current?.focus();
  }, [index]);

  const { state, choices, hints } = questions[index]!;
  const result = results[index];
  const isLast = index === questions.length - 1;
  const score = {
    correct: results.filter(Boolean).length,
    answered: results.length,
  };

  function guess(answer: string) {
    const isCorrect =
      mode === 'easy'
        ? answer === state.name
        : isCloseEnough(answer, state.name, usStateNames);
    setResults([...results, isCorrect]);
  }

  return (
    <>
      <div className={styles.bar}>
        <p ref={progressRef} className={styles.progress} tabIndex={-1}>
          State {index + 1} of {questions.length}
        </p>
        <Button
          variant="outline"
          disabled={score.answered === 0}
          onClick={() => onFinish(score)}
        >
          Finish now
        </Button>
        <ScoreBadge {...score} />
      </div>
      <FlipCard
        key={index}
        front={
          <QuestionCard
            mode={mode}
            state={state}
            choices={choices}
            hints={hints}
            onGuess={guess}
          />
        }
        back={
          result === undefined ? null : (
            <ResultCard
              isCorrect={result}
              stateName={state.name}
              nextLabel={isLast ? 'See my score' : 'Next state'}
              onNext={() => (isLast ? onFinish(score) : setIndex(index + 1))}
            />
          )
        }
      />
    </>
  );
}
