import { HandwrittenText, Toggle } from '../../components';
import styles from './LearnTheLettersPage.module.css';
import { alphabets, type LetterSize } from './letters';

const sizes: { value: LetterSize; label: string }[] = [
  { value: 'big', label: 'ABC' },
  { value: 'small', label: 'abc' },
];

interface LetterPickerProps {
  size: LetterSize;
  onSizeChange: (size: LetterSize) => void;
  written: ReadonlySet<string>;
  /** Gets the keyboard focus, when coming back from practicing it. */
  lastLetter: string | null;
  onPick: (letter: string) => void;
}

/** The whole alphabet, to pick a letter to practice. */
export function LetterPicker({
  size,
  onSizeChange,
  written,
  lastLetter,
  onPick,
}: LetterPickerProps) {
  return (
    <>
      <div className={styles.bar}>
        <h2>What letters do you want to write?</h2>
        <Toggle
          label="Letter size"
          options={sizes}
          value={size}
          onChange={onSizeChange}
        />
      </div>
      <div className={styles.letters}>
        {alphabets[size].map((letter) => {
          const isWritten = written.has(letter);
          return (
            <button
              key={letter}
              type="button"
              className={`${styles.letter} ${isWritten ? styles.written : ''}`}
              aria-label={isWritten ? `${letter}, done` : letter}
              autoFocus={letter === lastLetter}
              onClick={() => onPick(letter)}
            >
              <HandwrittenText
                className={styles.tileLetter}
                text={letter}
                roomForTail={size === 'small'}
              />
              {isWritten && (
                <svg
                  className={styles.tick}
                  viewBox="0 0 36 36"
                  aria-hidden="true"
                >
                  <circle cx="18" cy="18" r="18" />
                  <path d="M10 18.5L16 24.5L26.5 12.5" />
                </svg>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}
