import { Button } from '../../components';
import styles from './GuessTheStatePage.module.css';

export type Mode = 'easy' | 'hard';

export function ModePicker({ onPick }: { onPick: (mode: Mode) => void }) {
  return (
    <>
      <h2 className={styles.centered}>How do you want to play?</h2>
      <div className={styles.modes}>
        <div className={styles.mode}>
          <h3>Easy</h3>
          <p>Pick the state from 4 choices.</p>
          <Button onClick={() => onPick('easy')}>Play Easy</Button>
        </div>
        <div className={styles.mode}>
          <h3>Hard</h3>
          <p>Type the state’s name. Small spelling slips are OK!</p>
          <Button onClick={() => onPick('hard')}>Play Hard</Button>
        </div>
      </div>
    </>
  );
}
