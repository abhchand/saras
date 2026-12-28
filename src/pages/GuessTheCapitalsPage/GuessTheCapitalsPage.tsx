import { useState } from 'react';
import {
  FinalScore,
  ModePicker,
  SiteHeader,
  Toggle,
  type Mode,
  type Score,
} from '../../components';
import { usePageTitle } from '../../lib/usePageTitle';
import { Game } from './Game';
import styles from './GuessTheCapitalsPage.module.css';
import type { Target } from './questions';

type Screen =
  | { name: 'mode' }
  | { name: 'game'; mode: Mode }
  | { name: 'score'; mode: Mode; score: Score };

const targetOptions: { value: Target; label: string }[] = [
  { value: 'capital', label: 'Guess the Capital' },
  { value: 'state', label: 'Guess the State' },
];

const descriptions: Record<Target, Record<Mode, string>> = {
  capital: {
    easy: 'See a state and pick its capital from 4 choices.',
    hard: 'See a state and type its capital. Small spelling slips are OK!',
  },
  state: {
    easy: 'See a capital and pick its state from 4 choices.',
    hard: 'See a capital and type its state. Small spelling slips are OK!',
  },
};

export function GuessTheCapitalsPage() {
  usePageTitle('Guess the Capitals');
  const [target, setTarget] = useState<Target>('capital');
  const [screen, setScreen] = useState<Screen>({ name: 'mode' });

  return (
    <>
      <SiteHeader backTo="/us-states" backLabel="All games">
        <h1 className={styles.title}>Guess the Capitals</h1>
      </SiteHeader>
      <main className={styles.main}>
        {screen.name === 'mode' && (
          <ModePicker
            descriptions={descriptions[target]}
            onPick={(mode) => setScreen({ name: 'game', mode })}
          >
            <Toggle
              label="Which game?"
              options={targetOptions}
              value={target}
              onChange={setTarget}
            />
          </ModePicker>
        )}
        {screen.name === 'game' && (
          <Game
            target={target}
            mode={screen.mode}
            onFinish={(score) =>
              setScreen({ name: 'score', mode: screen.mode, score })
            }
          />
        )}
        {screen.name === 'score' && (
          <FinalScore
            score={screen.score}
            noun={target}
            onPlayAgain={() => setScreen({ name: 'game', mode: screen.mode })}
            onChangeMode={() => setScreen({ name: 'mode' })}
          />
        )}
      </main>
    </>
  );
}
