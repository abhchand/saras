import { useState } from 'react';
import {
  AnswerForm,
  Button,
  ChoiceButtons,
  HintList,
  InlineSvg,
  type Mode,
} from '../../components';
import { getUsStateOutline } from '../../data/usStateOutlines';
import styles from './GuessTheCapitalsPage.module.css';
import type { Question, Target } from './questions';

interface QuestionCardProps {
  target: Target;
  mode: Mode;
  question: Question;
  onGuess: (answer: string) => void;
}

export function QuestionCard({
  target,
  mode,
  question: { state, choices, hints },
  onGuess,
}: QuestionCardProps) {
  const [hintCount, setHintCount] = useState(0);
  const isCapital = target === 'capital';
  const questionText = isCapital
    ? `What is the capital of ${state.name}?`
    : `${state.capital} is the capital of which state?`;

  return (
    <div className={styles.question}>
      <div className={styles.shown}>
        <p className={styles.name}>{isCapital ? state.name : state.capital}</p>
        {isCapital && (
          <InlineSvg
            className={styles.outline}
            svg={getUsStateOutline(state.abbreviation)}
            label={`Outline of ${state.name}, with a dot at its capital`}
          />
        )}
      </div>
      <HintList hints={hints.slice(0, hintCount)} />
      <h2>{questionText}</h2>
      {mode === 'easy' ? (
        <ChoiceButtons
          label={questionText}
          choices={choices}
          onChoose={onGuess}
        />
      ) : (
        <AnswerForm
          label={isCapital ? 'Type the capital' : 'Type the state’s name'}
          onAnswer={onGuess}
        />
      )}
      <Button
        className={styles.hint}
        disabled={hintCount === hints.length}
        onClick={() => setHintCount(hintCount + 1)}
      >
        Give me a hint
      </Button>
    </div>
  );
}
