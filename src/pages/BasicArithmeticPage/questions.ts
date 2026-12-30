import type { Mode } from '../../components';
import { shuffle } from '../../lib/shuffle';

export type Operation =
  'addition' | 'subtraction' | 'multiplication' | 'division';

export interface Question {
  operation: Operation;
  top: number;
  bottom: number;
  answer: number;
}

export const QUESTIONS_PER_ROUND = 10;

export const signs: Record<Operation, string> = {
  addition: '+',
  subtraction: '−',
  multiplication: '×',
  division: '÷',
};

/**
 * The largest total when adding, number when subtracting or dividing, and
 * product when multiplying.
 */
const limits: Record<Mode, Record<Operation, number>> = {
  easy: { addition: 20, subtraction: 20, multiplication: 50, division: 20 },
  hard: { addition: 50, subtraction: 50, multiplication: 100, division: 50 },
};

/** In Hard, each problem's biggest number is above this. */
const HARD_ABOVE = 20;

/** Multiplication and division use the times tables from 2 to 12. */
const SMALLEST_FACTOR = 2;
const LARGEST_FACTOR = 12;

/** Every problem that can be asked. No answer is negative or a fraction. */
export function getAllQuestions(operation: Operation, mode: Mode): Question[] {
  const usesTables = operation === 'multiplication' || operation === 'division';
  const smallest = usesTables ? SMALLEST_FACTOR : 1;
  const largest = usesTables ? LARGEST_FACTOR : limits[mode][operation];
  const questions: Question[] = [];

  for (let first = smallest; first <= largest; first++) {
    for (let second = smallest; second <= largest; second++) {
      // Subtraction undoes adding, and division undoes multiplying.
      const whole = usesTables ? first * second : first + second;
      if (whole > limits[mode][operation]) continue;
      if (mode === 'hard' && whole <= HARD_ABOVE) continue;
      questions.push(
        operation === 'addition' || operation === 'multiplication'
          ? { operation, top: first, bottom: second, answer: whole }
          : { operation, top: whole, bottom: first, answer: second },
      );
    }
  }
  return questions;
}

/** One round, shared evenly between the operations, with no repeats. */
export function createQuestions(
  operations: readonly Operation[],
  mode: Mode,
): Question[] {
  const order = shuffle(operations);
  const pools = order.map((operation) =>
    shuffle(getAllQuestions(operation, mode)),
  );
  return shuffle(
    Array.from(
      { length: QUESTIONS_PER_ROUND },
      (_, index) =>
        pools[index % pools.length]![Math.floor(index / pools.length)]!,
    ),
  );
}
