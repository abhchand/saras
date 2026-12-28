import { useState } from 'react';
import { SiteHeader } from '../../components';
import { FinalScore } from './FinalScore';
import { Game, type Score } from './Game';
import styles from './GuessTheStatePage.module.css';
import { ModePicker, type Mode } from './ModePicker';

type Screen =
  | { name: 'mode' }
  | { name: 'game'; mode: Mode }
  | { name: 'score'; mode: Mode; score: Score };

export function GuessTheStatePage() {
  const [screen, setScreen] = useState<Screen>({ name: 'mode' });

  return (
    <>
      <SiteHeader backTo="/us-states" backLabel="All games">
        <h1 className={styles.title}>Guess the State</h1>
      </SiteHeader>
      <main className={styles.main}>
        {screen.name === 'mode' && (
          <ModePicker onPick={(mode) => setScreen({ name: 'game', mode })} />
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
            onPlayAgain={() => setScreen({ name: 'game', mode: screen.mode })}
            onChangeMode={() => setScreen({ name: 'mode' })}
          />
        )}
      </main>
    </>
  );
}
