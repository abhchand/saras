import type { StateLook } from '../../components';
import { usStates } from '../../data/usStates';

/** How the map draws each state, by abbreviation. */
export function getLooks(
  named: readonly string[],
  selected: string | null,
  isFinished: boolean,
): Record<string, StateLook> {
  return Object.fromEntries(
    usStates.map(({ abbreviation }): [string, StateLook] => {
      if (named.includes(abbreviation)) return [abbreviation, 'named'];
      if (isFinished) return [abbreviation, 'missed'];
      return [abbreviation, abbreviation === selected ? 'selected' : 'empty'];
    }),
  );
}
