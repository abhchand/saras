import { describe, expect, it, test } from 'vitest';
import { usStateCapitals, usStates } from '../../data/usStates';
import { normalizeName } from '../../lib/matchName';
import {
  createQuestions,
  getAnswer,
  getHints,
  isTypedAnswerRight,
  type Target,
} from './questions';

const targets: Target[] = ['capital', 'state'];

function findByCapital(capital: string) {
  return usStates.find((state) => state.capital === capital)!;
}

describe.each(targets)('guessing the %s', (target) => {
  test.each(usStates)('$name has hints, and none say the answer', (state) => {
    const hints = getHints(state, target);
    expect(hints.length).toBeGreaterThanOrEqual(target === 'capital' ? 1 : 4);
    expect(new Set(hints).size).toBe(hints.length);
    for (const hint of hints) {
      expect(normalizeName(hint)).not.toContain(
        normalizeName(getAnswer(state, target)),
      );
      expect(hint).not.toMatch(/^The capital is /);
    }
  });

  it('asks about all 50 states once', () => {
    const names = createQuestions(target).map(({ state }) => state.name);
    expect(names).toHaveLength(50);
    expect(new Set(names).size).toBe(50);
  });

  it('offers four different choices, including the answer', () => {
    for (const { state, choices } of createQuestions(target)) {
      expect(choices).toHaveLength(4);
      expect(new Set(choices).size).toBe(4);
      expect(choices).toContain(getAnswer(state, target));
    }
  });
});

describe('getHints', () => {
  it('gives only the first letter when guessing the capital', () => {
    const missouri = findByCapital('Jefferson City');
    expect(getHints(missouri, 'capital')).toEqual([
      'The capital starts with J.',
    ]);
  });

  it('gives the first letter and state hints when guessing the state', () => {
    const arizona = findByCapital('Phoenix');
    const hints = getHints(arizona, 'state');
    expect(hints).toContain('The state starts with A.');
    expect(hints).toContain(arizona.funFacts[0]);
    expect(hints.filter((hint) => hint.includes('largest cities'))).toEqual([
      'One of its largest cities is Tucson.',
    ]);
  });
});

describe('isTypedAnswerRight', () => {
  test.each([
    ['Saint Paul', 'St. Paul'],
    ['st paul', 'St. Paul'],
    ['Tallahasee', 'Tallahassee'],
    ['jefferson city', 'Jefferson City'],
    ['Des Moins', 'Des Moines'],
  ])('accepts %j for %s', (typed, capital) => {
    const state = findByCapital(capital);
    expect(isTypedAnswerRight(typed, state, 'capital')).toBe(true);
  });

  test.each([
    ['Jefferson', 'Jefferson City'],
    ['Carson', 'Carson City'],
    ['Salt Lake', 'Salt Lake City'],
    ['Oklahoma', 'Oklahoma City'],
    ['Dover', 'Denver'],
    ['Columbia', 'Columbus'],
    ['Ohio', 'Columbus'],
  ])('rejects %j for %s', (typed, capital) => {
    const state = findByCapital(capital);
    expect(isTypedAnswerRight(typed, state, 'capital')).toBe(false);
  });

  it('matches each capital to its own state only', () => {
    for (const capital of usStateCapitals) {
      const matches = usStates.filter((state) =>
        isTypedAnswerRight(capital, state, 'capital'),
      );
      expect(matches).toEqual([findByCapital(capital)]);
    }
  });

  it('checks state names when guessing the state', () => {
    const missouri = findByCapital('Jefferson City');
    expect(isTypedAnswerRight('Misouri', missouri, 'state')).toBe(true);
    expect(isTypedAnswerRight('Jefferson City', missouri, 'state')).toBe(false);
  });
});
