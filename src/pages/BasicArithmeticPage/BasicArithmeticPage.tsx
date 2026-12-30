import { useState } from 'react';
import {
  CheckboxGroup,
  FinalScore,
  ModePicker,
  SiteHeader,
  type Mode,
  type Score,
} from '../../components';
import { usePageTitle } from '../../lib/usePageTitle';
import styles from './BasicArithmeticPage.module.css';
import { Game } from './Game';
import type { Operation } from './questions';

type Screen =
  | { name: 'setup' }
  | { name: 'game'; mode: Mode }
  | { name: 'score'; mode: Mode; score: Score };

const operationOptions: { value: Operation; label: string }[] = [
  { value: 'addition', label: 'Addition' },
  { value: 'subtraction', label: 'Subtraction' },
  { value: 'multiplication', label: 'Multiplication' },
  { value: 'division', label: 'Division' },
];

const descriptions: Record<Mode, string> = {
  easy: 'Small, friendly numbers.',
  hard: 'Bigger numbers for a challenge.',
};

export function BasicArithmeticPage() {
  usePageTitle('Basic Arithmetic');
  const [operations, setOperations] = useState<Operation[]>(['addition']);
  const [screen, setScreen] = useState<Screen>({ name: 'setup' });

  return (
    <>
      <SiteHeader backTo="/math" backLabel="All games">
        <h1 className={styles.title}>Basic Arithmetic</h1>
      </SiteHeader>
      <main className={styles.main}>
        {screen.name === 'setup' && (
          <div className={styles.setup}>
            <CheckboxGroup
              label="What do you want to practice?"
              options={operationOptions}
              values={operations}
              onChange={setOperations}
            />
            <ModePicker
              descriptions={descriptions}
              onPick={(mode) => setScreen({ name: 'game', mode })}
            />
          </div>
        )}
        {screen.name === 'game' && (
          <Game
            operations={operations}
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
            onChangeMode={() => setScreen({ name: 'setup' })}
          />
        )}
      </main>
    </>
  );
}
