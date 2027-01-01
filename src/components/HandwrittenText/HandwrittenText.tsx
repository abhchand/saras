import { hasTail, layOut } from '../../lib/handwriting';
import styles from './HandwrittenText.module.css';

interface HandwrittenTextProps {
  text: string;
  /** Leaves room for a tail even without one, so letters in a row line up. */
  roomForTail?: boolean;
  className?: string;
}

/** Text in the letter shapes that the writing games teach. Decoration only. */
export function HandwrittenText({
  text,
  roomForTail = hasTail(text),
  className,
}: HandwrittenTextProps) {
  const { strokes, width } = layOut(text);
  return (
    <svg
      className={[styles.text, className].filter(Boolean).join(' ')}
      viewBox={`-8 -8 ${width + 16} ${roomForTail ? 166 : 116}`}
      aria-hidden="true"
    >
      {strokes.map(({ d, x }, i) => (
        <path key={i} d={d} transform={`translate(${x} 0)`} />
      ))}
    </svg>
  );
}
