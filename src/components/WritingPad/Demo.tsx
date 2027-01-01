import { useEffect, useEffectEvent, useState } from 'react';
import { toPath, type Point } from '../../lib/handwriting';
import styles from './WritingPad.module.css';

/** How many points to draw each millisecond. */
const SPEED = 0.075;
/** Waits between strokes, in points, and after the last one, in milliseconds. */
const PAUSE = 12;
const END_PAUSE = 900;
/** How long each stroke shows before the next, with reduced motion on. */
const STEP = 800;

interface DemoProps {
  /** The points along each stroke. */
  strokes: Point[][];
  onEnd: () => void;
}

/** Draws the strokes one by one, to show how to write them. */
export function Demo({ strokes, onEnd }: DemoProps) {
  const [{ stroke, count }, setDrawn] = useState({ stroke: 0, count: 0 });
  const handleEnd = useEffectEvent(onEnd);

  useEffect(() => {
    let frame = 0;
    let timer = 0;
    let current = 0;

    // With reduced motion on, each stroke appears whole.
    function showNext() {
      if (current === strokes.length) return handleEnd();
      setDrawn({ stroke: current, count: strokes[current].length });
      current += 1;
      timer = window.setTimeout(showNext, STEP);
    }

    let drawn = 0;
    let before: number | null = null;
    function draw(now: number) {
      // A page left in the background would otherwise jump ahead.
      drawn += before === null ? 0 : Math.min(now - before, 50) * SPEED;
      before = now;
      if (drawn >= strokes[current].length + PAUSE) {
        current += 1;
        drawn = 0;
      }
      setDrawn({ stroke: current, count: Math.floor(drawn) });
      if (current < strokes.length) frame = requestAnimationFrame(draw);
      else timer = window.setTimeout(() => handleEnd(), END_PAUSE);
    }

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) showNext();
    else frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [strokes]);

  const underWay = strokes[stroke]?.slice(0, count + 1);
  const tip = underWay?.at(-1);
  return (
    <>
      {strokes.slice(0, stroke).map((points, i) => (
        <path key={i} className={styles.demo} d={toPath(points)} />
      ))}
      {underWay && <path className={styles.demo} d={toPath(underWay)} />}
      {tip && <circle className={styles.dot} cx={tip.x} cy={tip.y} r="10" />}
    </>
  );
}
