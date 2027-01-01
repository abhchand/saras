export type LetterSize = 'big' | 'small';

const big = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];

export const alphabets: Record<LetterSize, string[]> = {
  big,
  small: big.map((letter) => letter.toLowerCase()),
};
