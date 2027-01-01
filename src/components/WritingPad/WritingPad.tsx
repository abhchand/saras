import {
  useMemo,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from 'react';
import {
  follow,
  hasTail,
  isFinished,
  isNearStart,
  layOut,
  LINES,
  toPath,
  TRACING,
  UNGUIDED,
  type Point,
  type Stroke,
} from '../../lib/handwriting';
import { Demo } from './Demo';
import styles from './WritingPad.module.css';

/** What just happened on the paper, and how many strokes are done. */
export interface WritingProgress {
  event: 'finished-stroke' | 'finished' | 'started-away' | 'lifted' | 'strayed';
  strokesDone: number;
}

interface WritingPadProps {
  /** What to write. To start again, give the component a new `key`. */
  text: string;
  /** Shows dashes to trace. */
  isGuided: boolean;
  /** Shows how to write it, instead of letting the child write. */
  isDemo: boolean;
  onProgress: (progress: WritingProgress) => void;
  onDemoEnd: () => void;
}

/** Points along a stroke, 2 units apart. */
function samplePoints({ d, x }: Stroke): Point[] {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  const length = path.getTotalLength();
  const count = Math.max(1, Math.round(length / 2));
  return Array.from({ length: count + 1 }, (_, i) => {
    const point = path.getPointAtLength((length * i) / count);
    return { x: point.x + x, y: point.y };
  });
}

/** Lined paper to write on with a finger, a pen or a mouse. */
export function WritingPad({
  text,
  isGuided,
  isDemo,
  onProgress,
  onDemoEnd,
}: WritingPadProps) {
  const { strokes, width } = useMemo(() => layOut(text), [text]);
  const points = useMemo(() => strokes.map(samplePoints), [strokes]);
  const leniency = isGuided ? TRACING : UNGUIDED;

  /** Finished strokes, as the child drew them. */
  const [ink, setInk] = useState<string[]>([]);
  const [strokesDone, setStrokesDone] = useState(0);
  /** The stroke under way. Lifting the pen in the middle starts a new line. */
  const [lines, setLines] = useState<Point[][]>([]);
  /** The furthest point of the stroke under way, or null before it starts. */
  const [reached, setReached] = useState<number | null>(null);
  const [isWriting, setIsWriting] = useState(false);

  // Moves can arrive faster than renders, so the pen keeps its own place.
  const pen = useRef<{
    id: number;
    at: Point;
    reached: number;
    lines: Point[][];
    hasStrayed: boolean;
  } | null>(null);

  const isDone = strokesDone >= strokes.length;

  function finishStroke(drawn: Point[][]) {
    const done = strokesDone + 1;
    pen.current = null;
    setIsWriting(false);
    setInk([...ink, ...drawn.map(toInk)]);
    setLines([]);
    setReached(null);
    setStrokesDone(done);
    onProgress({
      event: done === strokes.length ? 'finished' : 'finished-stroke',
      strokesDone: done,
    });
  }

  function handleDown(event: PointerEvent<SVGSVGElement>) {
    if (pen.current || isDemo || isDone) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    const at = toPaper(event);
    const stroke = points[strokesDone];
    if (!isNearStart(at, stroke[reached ?? 0])) {
      onProgress({ event: 'started-away', strokesDone });
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    const drawn = [...lines, [at]];
    // The dot on an i or a j only needs a tap.
    if (stroke.length <= 2) {
      finishStroke(drawn);
      return;
    }
    pen.current = {
      id: event.pointerId,
      at,
      reached: reached ?? 0,
      lines: drawn,
      hasStrayed: false,
    };
    setLines(drawn);
    setReached(reached ?? 0);
    setIsWriting(true);
  }

  function handleMove(event: PointerEvent<SVGSVGElement>) {
    const current = pen.current;
    if (current?.id !== event.pointerId || current.hasStrayed) return;

    const at = toPaper(event);
    const next = follow(
      points[strokesDone],
      current.reached,
      current.at,
      at,
      leniency,
    );
    current.hasStrayed = next === null;
    current.reached = next ?? current.reached;
    current.at = at;
    current.lines = [
      ...current.lines.slice(0, -1),
      [...current.lines[current.lines.length - 1], at],
    ];
    setLines(current.lines);
    setReached(current.reached);
  }

  function handleUp(event: PointerEvent<SVGSVGElement>) {
    const current = pen.current;
    if (current?.id !== event.pointerId) return;

    if (
      !current.hasStrayed &&
      isFinished(points[strokesDone], current.reached, leniency)
    ) {
      finishStroke(current.lines);
      return;
    }
    pen.current = null;
    setIsWriting(false);
    if (current.hasStrayed) {
      setLines([]);
      setReached(null);
    }
    onProgress({
      event: current.hasStrayed ? 'strayed' : 'lifted',
      strokesDone,
    });
  }

  return (
    <svg
      className={styles.pad}
      viewBox={`-16 -20 ${width + 32} ${hasTail(text) ? 188 : 140}`}
      role="img"
      aria-label={`Writing paper for ${text}`}
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={handleUp}
      onPointerCancel={handleUp}
    >
      {/* Far wider than the letters, to cross the paper whatever its shape. */}
      <path className={styles.topLine} d={`M-2000 ${LINES.top}H4000`} />
      <path className={styles.middleLine} d={`M-2000 ${LINES.middle}H4000`} />
      <path className={styles.baseLine} d={`M-2000 ${LINES.base}H4000`} />

      {isGuided &&
        strokes.map(({ d, x }, i) => (
          <g key={i} transform={`translate(${x} 0)`}>
            <path className={styles.guide} d={d} />
            <path className={styles.dashes} d={d} />
          </g>
        ))}

      {[...ink, ...lines.map(toInk)].map((d, i) => (
        <path key={i} className={styles.ink} d={d} />
      ))}

      {isDemo ? (
        <Demo strokes={points} onEnd={onDemoEnd} />
      ) : (
        !isDone &&
        !isWriting && (
          <StartDot points={points[strokesDone]} from={reached ?? 0}>
            {strokes[strokesDone].order}
          </StartDot>
        )
      )}
    </svg>
  );
}

/** Where the pointer is, in the same units as the letters. */
function toPaper(event: PointerEvent<SVGSVGElement>): Point {
  const matrix = event.currentTarget.getScreenCTM()?.inverse();
  const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(
    matrix,
  );
  return { x, y };
}

/** A path for a drawn line. A tap becomes a dot. */
function toInk(line: Point[]) {
  return toPath(line.length > 1 ? line : [line[0], line[0]]);
}

interface StartDotProps {
  points: Point[];
  from: number;
  children: ReactNode;
}

/** The numbered dot to start from, and an arrow for which way to go. */
function StartDot({ points, from, children }: StartDotProps) {
  const { x, y } = points[from];
  const hasRoom = points.length - from > 16;
  const tip = points[from + 12];
  const next = points[from + 13];
  const arrow = hasRoom && {
    transform: `translate(${tip.x} ${tip.y}) rotate(${
      (Math.atan2(next.y - tip.y, next.x - tip.x) * 180) / Math.PI
    })`,
    d: 'M-5 -6L3 0L-5 6',
  };
  return (
    <>
      {arrow && (
        <>
          <path className={styles.arrowEdge} {...arrow} />
          <path className={styles.arrow} {...arrow} />
        </>
      )}
      <circle className={styles.dot} cx={x} cy={y} r="10" />
      <text className={styles.order} x={x} y={y + 4.6}>
        {children}
      </text>
    </>
  );
}
