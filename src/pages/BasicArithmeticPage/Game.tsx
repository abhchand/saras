import { useState } from 'react';
import { Quiz, type Mode, type Score } from '../../components';
import styles from './BasicArithmeticPage.module.css';
import { QuestionCard } from './QuestionCard';
import { createQuestions, signs, type Operation } from './questions';

interface GameProps {
  operations: readonly Operation[];
  mode: Mode;
  onFinish: (score: Score) => void;
}

export function Game({ operations, mode, onFinish }: GameProps) {
  const [questions] = useState(() => createQuestions(operations, mode));
  const [typed, setTyped] = useState<number>();

  return (
    <Quiz
      questions={questions}
      cardName="Question"
      focusesAnswer
      renderQuestion={(question, onGuess) => (
        <QuestionCard
          question={question}
          onAnswer={(answer) => {
            setTyped(answer);
            onGuess(answer === question.answer);
          }}
        />
      )}
      renderAnswer={({ operation, top, bottom, answer }) => (
        <>
          <span className={styles.solution}>
            {top} {signs[operation]} {bottom} = {answer}
          </span>
          {typed !== answer && `You typed ${typed}.`}
        </>
      )}
      onFinish={onFinish}
    />
  );
}
