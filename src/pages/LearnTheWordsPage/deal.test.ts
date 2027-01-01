import { expect, it } from 'vitest';
import { dealRound, ROUND_SIZE } from './deal';

const words = [...'abcdefghijkl'];

it('goes through every word before one comes up again', () => {
  const first = dealRound([], words);
  const second = dealRound(first.deck, words);
  const third = dealRound(second.deck, words);
  const dealt = [...first.round, ...second.round, ...third.round];
  expect(new Set(dealt.slice(0, words.length)).size).toBe(words.length);
});

it('never repeats a word in a round', () => {
  let deck: string[] = [];
  for (let i = 0; i < 50; i++) {
    const dealt = dealRound(deck, words);
    expect(new Set(dealt.round).size).toBe(ROUND_SIZE);
    deck = dealt.deck;
  }
});
