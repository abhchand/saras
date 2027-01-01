import { expect, it } from 'vitest';
import { layOut } from '../lib/handwriting';
import { wordPictures } from './wordPictures';
import words from './words.json';

const all = [...words.easy, ...words.hard];

it('has 3 letters in easy words and 4 in hard ones', () => {
  expect(words.easy.filter((word) => word.length !== 3)).toEqual([]);
  expect(words.hard.filter((word) => word.length !== 4)).toEqual([]);
});

it('lists each word once', () => {
  expect(new Set(all).size).toBe(all.length);
});

it('has a picture for every word, and no others', () => {
  expect(Object.keys(wordPictures).sort()).toEqual([...all].sort());
});

it('can write every word', () => {
  for (const word of all) expect(() => layOut(word)).not.toThrow();
});
