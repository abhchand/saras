import type { CSSProperties } from 'react';
import usMap from '../../assets/us-map.svg?raw';
import { InlineSvg } from '../InlineSvg/InlineSvg';
import styles from './UsMap.module.css';

const VIEW_BOX = usMap.match(/viewBox="([^"]+)"/)![1];

// In map units. States smaller than this are hard to spot by color alone.
const TINY_STATE_SIZE = 40;
const RING_RADIUS = 34;

/** The middle of a state, if it is small enough to need a ring around it. */
function findTinyState(abbreviation: string) {
  const path = usMap.match(
    new RegExp(`data-state="${abbreviation}"[^>]* d="([^"]+)"`),
  )?.[1];
  if (!path) return null;

  const points = [...path.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)];
  const xs = points.map((point) => Number(point[1]));
  const ys = points.map((point) => Number(point[2]));
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  if (Math.max(right - left, bottom - top) > TINY_STATE_SIZE) return null;
  return { x: (left + right) / 2, y: (top + bottom) / 2 };
}

interface UsMapProps {
  /** Describes the map without naming the state, in case that is the answer. */
  label: string;
  /** Abbreviation of the state to highlight, such as "CA". */
  highlighted: string;
}

/** A map of the 50 states with one of them highlighted. */
export function UsMap({ label, highlighted }: UsMapProps) {
  const tiny = findTinyState(highlighted);
  const colors = {
    [`--state-${highlighted.toLowerCase()}`]: 'var(--color-yellow)',
  } as CSSProperties;

  return (
    <span className={styles.map} style={colors} role="img" aria-label={label}>
      <InlineSvg svg={usMap} />
      {tiny && (
        <svg className={styles.ring} viewBox={VIEW_BOX} aria-hidden="true">
          <circle cx={tiny.x} cy={tiny.y} r={RING_RADIUS} />
        </svg>
      )}
    </span>
  );
}
