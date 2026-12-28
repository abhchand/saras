import type { ReactNode } from 'react';
import styles from './FlipCard.module.css';

interface FlipCardProps {
  front: ReactNode;
  /** What the other side shows. The card flips once this is set. */
  back: ReactNode | null;
}

/** A card that turns over. Give it a new `key` to start again from the front. */
export function FlipCard({ front, back }: FlipCardProps) {
  const flipped = back !== null;
  return (
    <div className={styles.scene}>
      <div className={`${styles.card} ${flipped ? styles.flipped : ''}`}>
        <div className={styles.side} inert={flipped}>
          {front}
        </div>
        <div className={`${styles.side} ${styles.back}`} inert={!flipped}>
          {back}
        </div>
      </div>
    </div>
  );
}
