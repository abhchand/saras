import { describe, expect, it, test } from 'vitest';
import { usStates } from '../../data/usStates';
import { normalizeName } from '../../lib/matchName';
import { getHints } from './hints';
import { createQuestions } from './questions';

describe('getHints', () => {
  test.each(usStates)('$name has enough hints, and none name it', (state) => {
    const hints = getHints(state);
    expect(hints.length).toBeGreaterThanOrEqual(4);
    expect(new Set(hints).size).toBe(hints.length);
    for (const hint of hints) {
      expect(normalizeName(hint)).not.toContain(normalizeName(state.name));
    }
  });

  it('shows a city that is also the capital once', () => {
    const georgia = usStates.find(({ name }) => name === 'Georgia')!;
    const atlanta = getHints(georgia).filter((hint) => hint.includes('Atlanta'));
    expect(atlanta).toEqual(['The capital is Atlanta.']);
  });
});

describe('createQuestions', () => {
  it('asks about all 50 states once', () => {
    const names = createQuestions().map(({ state }) => state.name);
    expect(names).toHaveLength(50);
    expect(new Set(names).size).toBe(50);
  });

  it('offers four different choices, including the answer', () => {
    for (const { state, choices } of createQuestions()) {
      expect(choices).toHaveLength(4);
      expect(new Set(choices).size).toBe(4);
      expect(choices).toContain(state.name);
    }
  });
});
