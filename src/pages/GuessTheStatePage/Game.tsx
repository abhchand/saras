import { useState } from 'react';
import { Quiz, type Mode, type Score } from '../../components';
import { usStateNames } from '../../data/usStates';
import { isCloseEnough } from '../../lib/matchName';
import { QuestionCard } from './QuestionCard';
import { createQuestions } from './questions';

interface GameProps {
  mode: Mode;
  onFinish: (score: Score) => void;
}

export function Game({ mode, onFinish }: GameProps) {
  const [questions] = useState(createQuestions);

  return (
    <Quiz
      questions={questions}
      cardName="State"
      renderQuestion={({ state, choices, hints }, onGuess) => (
        <QuestionCard
          mode={mode}
          state={state}
          choices={choices}
          hints={hints}
          onGuess={(guess) =>
            onGuess(
              mode === 'easy'
                ? guess === state.name
                : isCloseEnough(guess, state.name, usStateNames),
            )
          }
        />
      )}
      renderAnswer={({ state }) => (
        <>
          This is <strong>{state.name}</strong>.
        </>
      )}
      onFinish={onFinish}
    />
  );
}
