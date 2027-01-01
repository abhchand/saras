import { describe, expect, it } from 'vitest';
import letterStrokes from '../data/letter-strokes.json';
import {
  follow,
  hasTail,
  isFinished,
  isNearStart,
  layOut,
  toPath,
  TRACING,
  UNGUIDED,
  type Point,
} from './handwriting';

/** A stroke straight down, with a point every 2 units. */
const line: Point[] = Array.from({ length: 51 }, (_, i) => ({ x: 0, y: i * 2 }));

/** Draws through some places in turn, as a pen would. */
function draw(points: Point[], pen: Point[], leniency = TRACING) {
  let reached: number | null = 0;
  for (let i = 1; i < pen.length && reached !== null; i++) {
    reached = follow(points, reached, pen[i - 1], pen[i], leniency);
  }
  return reached;
}

describe('letter strokes', () => {
  it('covers every big and small letter', () => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    expect(Object.keys(letterStrokes).sort().join('')).toBe(
      alphabet + alphabet.toLowerCase(),
    );
  });

  it('starts every stroke with a move', () => {
    for (const { strokes } of Object.values(letterStrokes)) {
      expect(strokes.length).toBeGreaterThan(0);
      for (const d of strokes) expect(d).toMatch(/^M[\d. -]+[LHVAC]/);
    }
  });
});

describe('layOut', () => {
  it('numbers the strokes within each letter and sets letters side by side', () => {
    const { strokes, width } = layOut('it');
    expect(strokes.map(({ letter, x, order }) => [letter, x, order])).toEqual([
      ['i', 0, 1],
      ['i', 0, 2],
      ['t', 30, 1],
      ['t', 30, 2],
    ]);
    expect(width).toBe(72);
  });

  it('refuses a character with no strokes', () => {
    expect(() => layOut('é')).toThrow();
  });
});

it('knows which letters have tails', () => {
  expect(hasTail('egg')).toBe(true);
  expect(hasTail('G')).toBe(false);
});

it('draws a path through points', () => {
  expect(toPath([{ x: 1, y: 2 }, { x: 3.14159, y: 4 }])).toBe('M1.0 2.0L3.1 4.0');
});

describe('follow', () => {
  it('reaches the end of a stroke, even in one fast move', () => {
    const reached = draw(line, [line[0], line[50]]);
    expect(reached).toBe(50);
    expect(isFinished(line, 50, TRACING)).toBe(true);
  });

  it('allows a wobble', () => {
    const wobbly = line.map(({ y }, i) => ({ x: i % 10 < 5 ? 10 : -10, y }));
    expect(draw(line, wobbly)).toBeGreaterThan(44);
  });

  it('stops at a stray, and allows more of one without dashes', () => {
    const wide = [{ x: 0, y: 0 }, { x: 21, y: 20 }, { x: 0, y: 100 }];
    expect(draw(line, wide)).toBeNull();
    expect(draw(line, wide, UNGUIDED)).not.toBeNull();
  });

  it('does not count going the wrong way', () => {
    expect(draw(line, [{ x: 0, y: 100 }, { x: 0, y: 0 }])).toBeNull();
  });

  it('does not skip around a stroke that ends where it starts', () => {
    const circle = Array.from({ length: 80 }, (_, i) => {
      const angle = (i / 79) * 2 * Math.PI;
      return { x: 25 * Math.sin(angle), y: -25 * Math.cos(angle) };
    });
    const reached = draw(circle, [circle[0], circle[2], circle[0]]);
    expect(isFinished(circle, reached ?? 0, TRACING)).toBe(false);
    expect(draw(circle, circle)).toBe(79);
  });
});

it('only starts close to the dot', () => {
  expect(isNearStart({ x: 15, y: 15 }, line[0])).toBe(true);
  expect(isNearStart({ x: 30, y: 0 }, line[0])).toBe(false);
});
