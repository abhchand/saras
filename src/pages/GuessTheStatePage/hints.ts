import type { UsState } from '../../data/usStates';
import { normalizeName } from '../../lib/matchName';

/** Every hint for a state, leaving out any that would give its name away. */
export function getHints(state: UsState): string[] {
  const otherCities = state.largestCities.filter(
    (city) => city !== state.capital,
  );
  const hints = [
    `The capital is ${state.capital}.`,
    `Its nickname is ${state.nickname}.`,
    ...state.funFacts,
    ...otherCities.map((city) =>
      state.largestCities.length === 1
        ? `Its largest city is ${city}.`
        : `One of its largest cities is ${city}.`,
    ),
  ];
  const name = normalizeName(state.name);
  return hints.filter((hint) => !normalizeName(hint).includes(name));
}
