import { useState } from 'react';
import { Quiz, type Mode, type Score } from '../../components';
import { QuestionCard } from './QuestionCard';
import {
  createQuestions,
  getAnswer,
  isTypedAnswerRight,
  type Target,
} from './questions';

interface GameProps {
  target: Target;
  mode: Mode;
  onFinish: (score: Score) => void;
}

export function Game({ target, mode, onFinish }: GameProps) {
  const [questions] = useState(() => createQuestions(target));

  return (
    <Quiz
      questions={questions}
      cardName="Card"
      renderQuestion={(question, onGuess) => (
        <QuestionCard
          target={target}
          mode={mode}
          question={question}
          onGuess={(guess) =>
            onGuess(
              mode === 'easy'
                ? guess === getAnswer(question.state, target)
                : isTypedAnswerRight(guess, question.state, target),
            )
          }
        />
      )}
      renderAnswer={({ state }) =>
        target === 'capital' ? (
          <>
            The capital of {state.name} is <strong>{state.capital}</strong>.
          </>
        ) : (
          <>
            {state.capital} is the capital of <strong>{state.name}</strong>.
          </>
        )
      }
      onFinish={onFinish}
    />
  );
}
