import letterStrokes from '../data/letter-strokes.json';

export interface Point {
  x: number;
  y: number;
}

/** One line of a letter, drawn without lifting the pen. */
export interface Stroke {
  /** SVG path, measured from the left edge of its own letter. */
  d: string;
  /** Where its letter starts. */
  x: number;
  /** Its place in the letter's writing order, from 1. */
  order: number;
  /** The letter it belongs to. */
  letter: string;
}

/** The writing lines: tall letters touch the top, and tails hang below 100. */
export const LINES = { top: 0, middle: 50, base: 100 };

const LETTER_GAP = 14;
const letters: Partial<Record<string, { width: number; strokes: string[] }>> =
  letterStrokes;

/** Every stroke of some text, in writing order, with its letters side by side. */
export function layOut(text: string) {
  let x = 0;
  const strokes: Stroke[] = [];
  for (const letter of text) {
    const shape = letters[letter];
    if (!shape) throw new Error(`No strokes for "${letter}"`);
    for (const [index, d] of shape.strokes.entries()) {
      strokes.push({ d, x, order: index + 1, letter });
    }
    x += shape.width + LETTER_GAP;
  }
  return { strokes, width: Math.max(0, x - LETTER_GAP) };
}

/** Whether any letter goes below the base line. */
export function hasTail(text: string) {
  return /[gjpqy]/.test(text);
}

/** An SVG path through some points. */
export function toPath(points: readonly Point[]) {
  return points
    .map(({ x, y }, i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join('');
}

/** How closely a child has to follow a stroke. Distances match the letters. */
export interface Leniency {
  /** How far the pen may wander from the stroke. */
  reach: number;
  /** How many points ahead the pen may skip, such as when cutting a corner. */
  ahead: number;
  /** How many points from the end still counts as finished. */
  short: number;
}

/** For tracing over dashes. */
export const TRACING: Leniency = { reach: 17, ahead: 12, short: 7 };
/** For writing with no dashes, which is harder. */
export const UNGUIDED: Leniency = { reach: 25, ahead: 18, short: 13 };

/** How near the pen has to start to the start of a stroke. */
const START_REACH = 26;
/** How many points back the pen may drift. */
const BEHIND = 8;
/** The longest step to check at once, so a fast pen can't jump off the line. */
const CHECK_EVERY = 4;

function distance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/** Whether the pen came down close enough to carry on from a point. */
export function isNearStart(pen: Point, start: Point) {
  return distance(pen, start) <= START_REACH;
}

/**
 * Follows the pen along a stroke, as it moves from one place to another.
 * `reached` is the furthest point so far. Returns the new one, or null if the
 * pen strayed.
 */
export function follow(
  points: readonly Point[],
  reached: number,
  from: Point,
  to: Point,
  { reach, ahead }: Leniency,
): number | null {
  const steps = Math.max(1, Math.ceil(distance(from, to) / CHECK_EVERY));
  for (let step = 1; step <= steps; step++) {
    const pen = {
      x: from.x + ((to.x - from.x) * step) / steps,
      y: from.y + ((to.y - from.y) * step) / steps,
    };
    // Only looks close by, as strokes can cross or go back over themselves.
    const last = Math.min(points.length - 1, reached + ahead);
    let nearest = reached;
    let gap = Infinity;
    for (let i = Math.max(0, reached - BEHIND); i <= last; i++) {
      const next = distance(points[i], pen);
      if (next < gap) {
        gap = next;
        nearest = i;
      }
    }
    if (gap > reach) return null;
    reached = Math.max(reached, nearest);
  }
  return reached;
}

/** Whether the pen got to the end of a stroke, or near enough. */
export function isFinished(
  points: readonly Point[],
  reached: number,
  { short }: Leniency,
) {
  return reached >= points.length - short;
}
