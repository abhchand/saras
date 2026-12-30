import { useState, type FormEvent } from 'react';
import { NumberPad, TextInput } from '../../components';
import styles from './BasicArithmeticPage.module.css';
import { signs, type Question } from './questions';

const MAX_DIGITS = 3;

const spokenSigns: Record<Question['operation'], string> = {
  addition: 'plus',
  subtraction: 'minus',
  multiplication: 'times',
  division: 'divided by',
};

interface QuestionCardProps {
  question: Question;
  onAnswer: (answer: number) => void;
}

/** A problem written in a column, with the answer box under the line. */
export function QuestionCard({
  question: { operation, top, bottom },
  onAnswer,
}: QuestionCardProps) {
  const [digits, setDigits] = useState('');

  function type(text: string) {
    setDigits(text.replace(/[^0-9]/g, '').slice(0, MAX_DIGITS));
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (digits !== '') onAnswer(Number(digits));
  }

  return (
    <form className={styles.question} onSubmit={submit}>
      <div className={styles.shown}>
        <div className={styles.problem}>
          {/* The answer box's label reads this out as a sentence. */}
          <div className={styles.numbers} aria-hidden="true">
            <span className={styles.top}>{top}</span>
            <span>{signs[operation]}</span>
            <span>{bottom}</span>
          </div>
          {/* The number pad is always there, so phones don't need a keyboard. */}
          <TextInput
            className={styles.answer}
            label={`What is ${top} ${spokenSigns[operation]} ${bottom}?`}
            value={digits}
            onChange={(event) => type(event.target.value)}
            inputMode="none"
            autoComplete="off"
            autoFocus
          />
        </div>
      </div>
      <NumberPad
        onDigit={(digit) => type(digits + digit)}
        onErase={() => setDigits(digits.slice(0, -1))}
        canSubmit={digits !== ''}
      />
    </form>
  );
}
