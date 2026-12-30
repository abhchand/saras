import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import type { Score } from '../FinalScore/FinalScore';
import { FlipCard } from '../FlipCard/FlipCard';
import { ResultCard } from '../ResultCard/ResultCard';
import { ScoreBadge } from '../ScoreBadge/ScoreBadge';
import styles from './Quiz.module.css';

interface QuizProps<Question> {
  /** Keep this the same for the whole game. */
  questions: readonly Question[];
  /** What each card is called, such as "State" for "State 1 of 50". */
  cardName: string;
  /** The front of a card. Call `onGuess` once, with whether it was right. */
  renderQuestion: (
    question: Question,
    onGuess: (isCorrect: boolean) => void,
  ) => ReactNode;
  /** A sentence giving the right answer, for the back of the card. */
  renderAnswer: (question: Question) => ReactNode;
  onFinish: (score: Score) => void;
  /** Set this if each question puts the focus in its own answer box. */
  focusesAnswer?: boolean;
}

/** A game of cards with one guess each, a running score and a way to stop. */
export function Quiz<Question>({
  questions,
  cardName,
  renderQuestion,
  renderAnswer,
  onFinish,
  focusesAnswer = false,
}: QuizProps<Question>) {
  /** Whether each guess so far was right, oldest first. */
  const [results, setResults] = useState<boolean[]>([]);
  const [index, setIndex] = useState(0);
  const progressRef = useRef<HTMLParagraphElement>(null);

  // Start each question at the top, for keyboards, screen readers and phones.
  useEffect(() => {
    if (!focusesAnswer) progressRef.current?.focus();
  }, [index, focusesAnswer]);

  const question = questions[index]!;
  const result = results[index];
  const isLast = index === questions.length - 1;
  const score = {
    correct: results.filter(Boolean).length,
    answered: results.length,
  };

  return (
    <>
      <div className={styles.bar}>
        <p ref={progressRef} className={styles.progress} tabIndex={-1}>
          {cardName} {index + 1} of {questions.length}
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
        front={renderQuestion(question, (isCorrect) =>
          setResults([...results, isCorrect]),
        )}
        back={
          result === undefined ? null : (
            <ResultCard
              isCorrect={result}
              answer={renderAnswer(question)}
              nextLabel={
                isLast ? 'See my score' : `Next ${cardName.toLowerCase()}`
              }
              onNext={() => (isLast ? onFinish(score) : setIndex(index + 1))}
            />
          )
        }
      />
    </>
  );
}
