import { describe, expect, it, test } from 'vitest';
import { usStateNames } from '../data/usStates';
import { levenshtein } from './levenshtein';
import { isCloseEnough } from './matchName';

test.each([
  ['', '', 0],
  ['', 'ohio', 4],
  ['ohio', 'ohio', 0],
  ['kansas', 'arkansas', 2],
  ['kitten', 'sitting', 3],
])('levenshtein(%j, %j) is %i', (a, b, distance) => {
  expect(levenshtein(a, b)).toBe(distance);
  expect(levenshtein(b, a)).toBe(distance);
});

describe('isCloseEnough', () => {
  test.each([
    ['Missisipi', 'Mississippi'],
    ['Masachusets', 'Massachusetts'],
    ['hawai', 'Hawaii'],
    ['newyork', 'New York'],
    ['  OHIO ', 'Ohio'],
    ['Noth Dakota', 'North Dakota'],
  ])('accepts %j for %s', (guess, answer) => {
    expect(isCloseEnough(guess, answer, usStateNames)).toBe(true);
  });

  test.each([
    ['Ilinoy', 'Illinois'],
    ['Kansas', 'Arkansas'],
    ['Arkansas', 'Kansas'],
    ['North Dakota', 'South Dakota'],
    ['Virginia', 'West Virginia'],
    ['CA', 'California'],
    ['', 'Ohio'],
  ])('rejects %j for %s', (guess, answer) => {
    expect(isCloseEnough(guess, answer, usStateNames)).toBe(false);
  });

  it('matches each state name to that state only', () => {
    for (const guess of usStateNames) {
      const matches = usStateNames.filter((answer) =>
        isCloseEnough(guess, answer, usStateNames),
      );
      expect(matches).toEqual([guess]);
    }
  });
});
