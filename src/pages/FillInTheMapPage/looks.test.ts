import { expect, it } from 'vitest';
import { getLooks } from './looks';

function count(looks: Record<string, string>, look: string) {
  return Object.values(looks).filter((value) => value === look).length;
}

it('starts with 50 empty states', () => {
  expect(count(getLooks([], null, false), 'empty')).toBe(50);
});

it('marks the named and selected states', () => {
  const looks = getLooks(['OH', 'TX'], 'RI', false);
  expect(looks).toMatchObject({ OH: 'named', TX: 'named', RI: 'selected' });
  expect(count(looks, 'empty')).toBe(47);
});

it('marks every state left as missed at the end', () => {
  const looks = getLooks(['OH', 'TX'], null, true);
  expect(count(looks, 'named')).toBe(2);
  expect(count(looks, 'missed')).toBe(48);
});
