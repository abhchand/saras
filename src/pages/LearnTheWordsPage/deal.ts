import { shuffle } from '../../lib/shuffle';

/** How many words are in a round. */
export const ROUND_SIZE = 5;

/**
 * Takes a round of words off the top of a shuffled deck. When the deck runs
 * low, the other words are shuffled back in, so no word comes up again until
 * the rest have had a turn.
 */
export function dealRound(deck: readonly string[], words: readonly string[]) {
  const cards =
    deck.length >= ROUND_SIZE
      ? deck
      : [...deck, ...shuffle(words.filter((word) => !deck.includes(word)))];
  return { round: cards.slice(0, ROUND_SIZE), deck: cards.slice(ROUND_SIZE) };
}
