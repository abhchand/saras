import { normalizeName } from '../lib/matchName';
import type { UsState } from './usStates';

/** Hints about a state that don't mention its capital. */
export function getUsStateHints(state: UsState): string[] {
  const otherCities = state.largestCities.filter(
    (city) => city !== state.capital,
  );
  return [
    `Its nickname is ${state.nickname}.`,
    ...state.funFacts,
    ...otherCities.map((city) =>
      state.largestCities.length === 1
        ? `Its largest city is ${city}.`
        : `One of its largest cities is ${city}.`,
    ),
  ];
}

/** Leaves out any hints that would give the answer away. */
export function withoutAnswer(hints: string[], answer: string): string[] {
  const name = normalizeName(answer);
  return hints.filter((hint) => !normalizeName(hint).includes(name));
}
