import { describe, expect, it } from 'vitest';
import {
  createQuestions,
  getAllQuestions,
  QUESTIONS_PER_ROUND,
  type Operation,
} from './questions';

const operations: Operation[] = [
  'addition',
  'subtraction',
  'multiplication',
  'division',
];

const solve: Record<Operation, (top: number, bottom: number) => number> = {
  addition: (top, bottom) => top + bottom,
  subtraction: (top, bottom) => top - bottom,
  multiplication: (top, bottom) => top * bottom,
  division: (top, bottom) => top / bottom,
};

function largest(operation: Operation, mode: 'easy' | 'hard') {
  const questions = getAllQuestions(operation, mode);
  return {
    number: Math.max(...questions.flatMap(({ top, bottom }) => [top, bottom])),
    answer: Math.max(...questions.map(({ answer }) => answer)),
  };
}

describe('getAllQuestions', () => {
  it.each(operations)(
    'gets %s right, with whole answers from 1 up',
    (operation) => {
      for (const mode of ['easy', 'hard'] as const) {
        for (const { top, bottom, answer } of getAllQuestions(
          operation,
          mode,
        )) {
          expect(answer).toBe(solve[operation](top, bottom));
          expect(Number.isInteger(answer)).toBe(true);
          expect(answer).toBeGreaterThanOrEqual(1);
        }
      }
    },
  );

  it('keeps addition totals to 20 in Easy and 50 in Hard', () => {
    expect(largest('addition', 'easy').answer).toBe(20);
    expect(largest('addition', 'hard').answer).toBe(50);
  });

  it('keeps subtraction and division numbers to 20 in Easy and 50 in Hard', () => {
    for (const operation of ['subtraction', 'division'] as const) {
      expect(largest(operation, 'easy').number).toBe(20);
      expect(largest(operation, 'hard').number).toBe(50);
    }
  });

  it('keeps multiplication answers to 50 in Easy and 100 in Hard', () => {
    expect(largest('multiplication', 'easy').answer).toBe(50);
    expect(largest('multiplication', 'hard').answer).toBe(100);
  });
});

describe('createQuestions', () => {
  it.each(operations)('fills a round of %s without repeats', (operation) => {
    for (const mode of ['easy', 'hard'] as const) {
      const questions = createQuestions([operation], mode);
      expect(questions).toHaveLength(QUESTIONS_PER_ROUND);
      expect(new Set(questions).size).toBe(QUESTIONS_PER_ROUND);
      expect(
        questions.every((question) => question.operation === operation),
      ).toBe(true);
    }
  });

  it('shares a round between the chosen operations', () => {
    const questions = createQuestions(operations, 'easy');
    for (const operation of operations) {
      const count = questions.filter(
        (question) => question.operation === operation,
      ).length;
      expect(count).toBeGreaterThanOrEqual(2);
      expect(count).toBeLessThanOrEqual(3);
    }
  });
});
