import { shuffle } from './shuffle';

const WRONG_CHOICES = 3;

/** The answer and three wrong choices from the same list, in random order. */
export function pickChoices(
  answer: string,
  all: readonly string[],
): string[] {
  const others = all.filter((other) => other !== answer);
  return shuffle([answer, ...shuffle(others).slice(0, WRONG_CHOICES)]);
}
