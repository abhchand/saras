import { useState } from 'react';
import {
  FinalScore,
  ModePicker,
  SiteHeader,
  type Mode,
  type Score,
} from '../../components';
import { usePageTitle } from '../../lib/usePageTitle';
import { Game } from './Game';
import styles from './GuessTheStatePage.module.css';

type Screen =
  | { name: 'mode' }
  | { name: 'game'; mode: Mode }
  | { name: 'score'; mode: Mode; score: Score };

export function GuessTheStatePage() {
  usePageTitle('Guess the State');
  const [screen, setScreen] = useState<Screen>({ name: 'mode' });

  return (
    <>
      <SiteHeader backTo="/us-states" backLabel="All games">
        <h1 className={styles.title}>Guess the State</h1>
      </SiteHeader>
      <main className={styles.main}>
        {screen.name === 'mode' && (
          <ModePicker
            descriptions={{
              easy: 'Pick the state from 4 choices.',
              hard: 'Type the state’s name. Small spelling slips are OK!',
            }}
            onPick={(mode) => setScreen({ name: 'game', mode })}
          />
        )}
        {screen.name === 'game' && (
          <Game
            mode={screen.mode}
            onFinish={(score) =>
              setScreen({ name: 'score', mode: screen.mode, score })
            }
          />
        )}
        {screen.name === 'score' && (
          <FinalScore
            score={screen.score}
            noun="state"
            onPlayAgain={() => setScreen({ name: 'game', mode: screen.mode })}
            onChangeMode={() => setScreen({ name: 'mode' })}
          />
        )}
      </main>
    </>
  );
}
