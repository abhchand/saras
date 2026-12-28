import { levenshtein } from './levenshtein';

/**
 * Drops capitals, accents, spaces and punctuation, so "New York" is "newyork".
 * "Saint" is shortened, so "Saint Paul" is the same as "St. Paul".
 */
export function normalizeName(text: string): string {
  return text
    .normalize('NFD')
    .toLowerCase()
    .replace(/\bsaint/g, 'st')
    .replace(/[^a-z]/g, '');
}

function maxTypos(name: string): number {
  if (name.length <= 5) return 1;
  if (name.length <= 8) return 2;
  return 3;
}

/**
 * Whether a typed guess is close enough to the answer.
 *
 * It must have few enough typos, and be closer to the answer than to any other
 * name. Without the second rule "Kansas" would pass for "Arkansas".
 */
export function isCloseEnough(
  guess: string,
  answer: string,
  allNames: readonly string[],
): boolean {
  const typed = normalizeName(guess);
  const target = normalizeName(answer);
  const typos = levenshtein(typed, target);
  if (typos > maxTypos(target)) return false;

  return allNames
    .map(normalizeName)
    .every((name) => name === target || levenshtein(typed, name) > typos);
}
