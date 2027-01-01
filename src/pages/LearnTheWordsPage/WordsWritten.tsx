import { useEffect, useRef } from 'react';
import { Button, HandwrittenText, InlineSvg } from '../../components';
import { wordPictures } from '../../data/wordPictures';
import styles from './LearnTheWordsPage.module.css';

interface WordsWrittenProps {
  words: string[];
  onPlayAgain: () => void;
  onChangeMode: () => void;
}

/** The screen after a round: every word that was written. */
export function WordsWritten({
  words,
  onPlayAgain,
  onChangeMode,
}: WordsWrittenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const hasWritten = words.length > 0;
  return (
    <div className={styles.end}>
      <h2 ref={headingRef} tabIndex={-1}>
        {hasWritten ? 'Great work!' : 'All done!'}
      </h2>
      <p>
        {hasWritten
          ? `You wrote ${words.length} ${words.length === 1 ? 'word' : 'words'}.`
          : 'Come back any time to write some words.'}
      </p>
      {hasWritten && (
        <ul className={styles.cards}>
          {words.map((word) => (
            <li key={word} className={styles.card}>
              <InlineSvg
                className={styles.picture}
                svg={wordPictures[word] ?? ''}
                label={word}
              />
              <HandwrittenText
                className={styles.cardWord}
                text={word}
                roomForTail
              />
            </li>
          ))}
        </ul>
      )}
      <div className={styles.endActions}>
        <Button onClick={onPlayAgain}>Play again</Button>
        <Button variant="outline" onClick={onChangeMode}>
          Change mode
        </Button>
      </div>
    </div>
  );
}
