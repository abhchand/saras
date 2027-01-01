import { useState } from 'react';
import { ModePicker, SiteHeader, type Mode } from '../../components';
import words from '../../data/words.json';
import { usePageTitle } from '../../lib/usePageTitle';
import { dealRound } from './deal';
import styles from './LearnTheWordsPage.module.css';
import { Round } from './Round';
import { WordsWritten } from './WordsWritten';

type Screen =
  | { name: 'setup' }
  | { name: 'round'; mode: Mode; words: string[] }
  | { name: 'end'; mode: Mode; written: string[] };

const descriptions: Record<Mode, string> = {
  easy: 'Trace short words, like sun and hat.',
  hard: 'Write longer words on your own, with no dashes.',
};

export function LearnTheWordsPage() {
  usePageTitle('Learn the Words');
  const [screen, setScreen] = useState<Screen>({ name: 'setup' });
  /** The words still to come in each mode. */
  const [decks, setDecks] = useState<Record<Mode, string[]>>({
    easy: [],
    hard: [],
  });

  function play(mode: Mode) {
    const { round, deck } = dealRound(decks[mode], words[mode]);
    setDecks({ ...decks, [mode]: deck });
    setScreen({ name: 'round', mode, words: round });
  }

  return (
    <>
      <SiteHeader backTo="/letters-and-writing" backLabel="All games">
        <h1 className={styles.title}>Learn the Words</h1>
      </SiteHeader>
      <main className={styles.main}>
        {screen.name === 'setup' && (
          <ModePicker descriptions={descriptions} onPick={play} />
        )}
        {screen.name === 'round' && (
          <Round
            words={screen.words}
            isGuided={screen.mode === 'easy'}
            onFinish={(written) =>
              setScreen({ name: 'end', mode: screen.mode, written })
            }
          />
        )}
        {screen.name === 'end' && (
          <WordsWritten
            words={screen.written}
            onPlayAgain={() => play(screen.mode)}
            onChangeMode={() => setScreen({ name: 'setup' })}
          />
        )}
      </main>
    </>
  );
}
