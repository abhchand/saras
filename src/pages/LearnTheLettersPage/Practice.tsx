import { useState } from 'react';
import {
  Button,
  HandwrittenText,
  Toggle,
  WritingPractice,
} from '../../components';
import styles from './LearnTheLettersPage.module.css';

type Step = 'trace' | 'write';

const steps: { value: Step; label: string }[] = [
  { value: 'trace', label: 'Trace it' },
  { value: 'write', label: 'Write it' },
];

interface PracticeProps {
  letter: string;
  /** Null after the last letter. */
  nextLetter: string | null;
  /** The letter was written without dashes. */
  onWritten: () => void;
  /** Goes to another letter, or back to all of them. */
  onLeave: (letter: string | null) => void;
}

/** Practices one letter: first tracing it, then writing it with no dashes. */
export function Practice({
  letter,
  nextLetter,
  onWritten,
  onLeave,
}: PracticeProps) {
  const [step, setStep] = useState<Step>('trace');
  const isTracing = step === 'trace';

  function goOn() {
    if (isTracing) {
      setStep('write');
      return;
    }
    setStep('trace');
    onLeave(nextLetter);
  }

  function nextLabel() {
    if (isTracing) return 'Now write it';
    return nextLetter ? 'Next letter' : 'All letters';
  }

  return (
    <>
      <div className={styles.bar}>
        <Toggle
          label="What to do"
          options={steps}
          value={step}
          onChange={setStep}
        />
        <Button
          className={styles.short}
          variant="outline"
          onClick={() => onLeave(null)}
        >
          All letters
        </Button>
      </div>
      <WritingPractice
        key={`${letter} ${step}`}
        text={letter}
        isGuided={isTracing}
        // A capital is always read as the letter's name.
        spokenText={letter.toUpperCase()}
        picture={
          <HandwrittenText className={styles.modelLetter} text={letter} />
        }
        heading={`${isTracing ? 'Trace' : 'Write'} the letter ${letter}`}
        startMessage={
          isTracing
            ? 'Follow the dashes from the yellow dot.'
            : 'No dashes now. Start at the yellow dot.'
        }
        doneMessage={
          isTracing
            ? 'You traced it! Now try it alone.'
            : 'You wrote it all by yourself!'
        }
        describeNext={({ order }) => `Nice! Now do line ${order}.`}
        onDone={isTracing ? undefined : onWritten}
        nextLabel={nextLabel}
        onNext={goOn}
      />
    </>
  );
}
