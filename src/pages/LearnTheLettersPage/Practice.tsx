import { useEffect, useRef, useState } from 'react';
import {
  Button,
  HandwrittenText,
  SpeakButton,
  Toggle,
  WritingPad,
  type WritingProgress,
} from '../../components';
import styles from './LearnTheLettersPage.module.css';

type Step = 'trace' | 'write';

const steps: { value: Step; label: string }[] = [
  { value: 'trace', label: 'Trace it' },
  { value: 'write', label: 'Write it' },
];

const startMessages: Record<Step, string> = {
  trace: 'Follow the dashes from the yellow dot.',
  write: 'No dashes now. Start at the yellow dot.',
};

function messageFor({ event, strokesDone }: WritingProgress, step: Step) {
  switch (event) {
    case 'started-away':
      return 'Start at the yellow dot.';
    case 'lifted':
      return 'Carry on from where you stopped.';
    case 'strayed':
      return 'Almost! Start again at the yellow dot.';
    case 'finished-stroke':
      return `Nice! Now do line ${strokesDone + 1}.`;
    case 'finished':
      return step === 'trace'
        ? 'You traced it! Now try it alone.'
        : 'You wrote it all by yourself!';
  }
}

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
  const [message, setMessage] = useState(startMessages.trace);
  const [isDone, setIsDone] = useState(false);
  const [isDemo, setIsDemo] = useState(false);
  /** Goes up with each new attempt, for a clean sheet of paper. */
  const [attempt, setAttempt] = useState(0);

  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  function restart(nextStep: Step, nextMessage = startMessages[nextStep]) {
    setStep(nextStep);
    setMessage(nextMessage);
    setIsDone(false);
    setIsDemo(false);
    setAttempt(attempt + 1);
  }

  function showMe() {
    restart(step, 'Watch how it goes.');
    setIsDemo(true);
  }

  function handleProgress(progress: WritingProgress) {
    setMessage(messageFor(progress, step));
    if (progress.event !== 'finished') return;
    setIsDone(true);
    if (step === 'write') onWritten();
  }

  function goOn() {
    if (step === 'trace') {
      restart('write');
      return;
    }
    restart('trace');
    onLeave(nextLetter);
  }

  return (
    <>
      <div className={styles.bar}>
        <Toggle
          label="What to do"
          options={steps}
          value={step}
          onChange={(nextStep) => restart(nextStep)}
        />
        <Button
          className={styles.short}
          variant="outline"
          onClick={() => onLeave(null)}
        >
          All letters
        </Button>
      </div>
      <div className={styles.task}>
        <div className={styles.model}>
          <HandwrittenText className={styles.modelLetter} text={letter} />
        </div>
        <div className={styles.words}>
          <h2 ref={headingRef} tabIndex={-1}>
            {step === 'trace' ? 'Trace' : 'Write'} the letter {letter}
          </h2>
          <p className={styles.message} aria-live="polite">
            {message}
          </p>
        </div>
        {/* A capital is always read as the letter's name. */}
        <SpeakButton
          key={letter}
          className={styles.speak}
          text={letter.toUpperCase()}
        />
      </div>
      <WritingPad
        key={`${letter} ${attempt}`}
        text={letter}
        isGuided={step === 'trace'}
        isDemo={isDemo}
        onProgress={handleProgress}
        onDemoEnd={() => restart(step, 'Your turn!')}
      />
      <div className={styles.actions}>
        <Button variant="outline" onClick={showMe}>
          Show me
        </Button>
        <Button variant="outline" onClick={() => restart(step)}>
          Start over
        </Button>
        <Button
          className={styles.next}
          variant={isDone ? 'yellow' : 'outline'}
          onClick={goOn}
        >
          {step === 'trace'
            ? 'Now write it'
            : nextLetter
              ? 'Next letter'
              : 'All letters'}
        </Button>
      </div>
    </>
  );
}
