import type { ReactNode } from 'react';
import { Button } from '../Button/Button';
import styles from './ModePicker.module.css';

export type Mode = 'easy' | 'hard';

interface ModePickerProps {
  /** What the player does in each mode. */
  descriptions: Record<Mode, string>;
  onPick: (mode: Mode) => void;
  /** Any other choices to make first, shown above the modes. */
  children?: ReactNode;
}

/** The screen before a game, for choosing between Easy and Hard. */
export function ModePicker({
  descriptions,
  onPick,
  children,
}: ModePickerProps) {
  return (
    <div className={styles.picker}>
      <h2>How do you want to play?</h2>
      {children}
      <div className={styles.modes}>
        <div className={styles.mode}>
          <h3>Easy</h3>
          <p>{descriptions.easy}</p>
          <Button onClick={() => onPick('easy')}>Play Easy</Button>
        </div>
        <div className={styles.mode}>
          <h3>Hard</h3>
          <p>{descriptions.hard}</p>
          <Button onClick={() => onPick('hard')}>Play Hard</Button>
        </div>
      </div>
    </div>
  );
}
