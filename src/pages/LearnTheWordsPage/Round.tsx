import { useState } from 'react';
import {
  Button,
  HandwrittenText,
  InlineSvg,
  WritingPractice,
} from '../../components';
import { wordPictures } from '../../data/wordPictures';
import { hasTail, type Stroke } from '../../lib/handwriting';
import styles from './LearnTheWordsPage.module.css';

function describeNext({ letter, order }: Stroke) {
  return order === 1
    ? `Nice! Now the letter ${letter}.`
    : `Keep going! Line ${order} of ${letter}.`;
}

interface RoundProps {
  words: string[];
  /** Shows dashes to trace. */
  isGuided: boolean;
  /** Called with the words that were written, without any skipped ones. */
  onFinish: (written: string[]) => void;
}

/** Writes a few words, one at a time. */
export function Round({ words, isGuided, onFinish }: RoundProps) {
  const [index, setIndex] = useState(0);
  const [written, setWritten] = useState<string[]>([]);
  const word = words[index];
  const isLast = index === words.length - 1;

  function nextLabel(isDone: boolean) {
    if (isLast) return 'Finish';
    return isDone ? 'Next word' : 'Skip this word';
  }

  return (
    <>
      <div className={styles.bar}>
        <p>
          Word {index + 1} of {words.length}
        </p>
        <Button
          className={styles.short}
          variant="outline"
          disabled={written.length === 0}
          onClick={() => onFinish(written)}
        >
          Finish now
        </Button>
      </div>
      <WritingPractice
        key={word}
        text={word}
        isGuided={isGuided}
        spokenText={word}
        picture={
          <InlineSvg className={styles.picture} svg={wordPictures[word] ?? ''} />
        }
        heading={
          <HandwrittenText
            className={hasTail(word) ? styles.wordWithTail : styles.word}
            text={word}
          />
        }
        headingLabel={word}
        startMessage={
          isGuided
            ? 'Follow the dashes from the yellow dot.'
            : 'Copy it. Start at the yellow dot.'
        }
        doneMessage={`You wrote ${word}!`}
        describeNext={describeNext}
        onDone={() => {
          // It may be written again, after starting over.
          if (!written.includes(word)) setWritten([...written, word]);
        }}
        nextLabel={nextLabel}
        onNext={() => (isLast ? onFinish(written) : setIndex(index + 1))}
      />
    </>
  );
}
