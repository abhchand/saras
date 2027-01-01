import { useState } from 'react';
import { SiteHeader } from '../../components';
import { usePageTitle } from '../../lib/usePageTitle';
import styles from './LearnTheLettersPage.module.css';
import { LetterPicker } from './LetterPicker';
import { Practice } from './Practice';
import { alphabets, type LetterSize } from './letters';

export function LearnTheLettersPage() {
  usePageTitle('Learn the Letters');
  const [size, setSize] = useState<LetterSize>('big');
  const [letter, setLetter] = useState<string | null>(null);
  /** The letter practiced last, to go back to in the picker. */
  const [lastLetter, setLastLetter] = useState<string | null>(null);
  /** Letters written without dashes since the page was opened. */
  const [written, setWritten] = useState<ReadonlySet<string>>(new Set());

  const alphabet = alphabets[size];

  function open(next: string | null) {
    setLastLetter(letter);
    setLetter(next);
  }

  return (
    <>
      <SiteHeader backTo="/letters-and-writing" backLabel="All games">
        <h1 className={styles.title}>Learn the Letters</h1>
      </SiteHeader>
      <main className={styles.main}>
        {letter === null ? (
          <LetterPicker
            size={size}
            onSizeChange={setSize}
            written={written}
            lastLetter={lastLetter}
            onPick={open}
          />
        ) : (
          <Practice
            letter={letter}
            nextLetter={alphabet[alphabet.indexOf(letter) + 1] ?? null}
            onWritten={() => setWritten(new Set([...written, letter]))}
            onLeave={open}
          />
        )}
      </main>
    </>
  );
}
