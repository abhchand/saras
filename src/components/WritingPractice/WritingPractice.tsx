import { useEffect, useRef, useState, type ReactNode } from 'react';
import { layOut, type Stroke } from '../../lib/handwriting';
import { Button } from '../Button/Button';
import { SpeakButton } from '../SpeakButton/SpeakButton';
import { WritingPad, type WritingProgress } from '../WritingPad/WritingPad';
import styles from './WritingPractice.module.css';

interface WritingPracticeProps {
  /** What to write. For something new, give the component a new `key`. */
  text: string;
  /** Shows dashes to trace. */
  isGuided: boolean;
  /** What to read out loud. */
  spokenText: string;
  /** Shown in the tile at the start, such as a picture. */
  picture: ReactNode;
  heading: ReactNode;
  /** Names the heading, if it has no text of its own. */
  headingLabel?: string;
  /** What to say before the first stroke, and after the last one. */
  startMessage: string;
  doneMessage: string;
  /** What to say before each of the other strokes. */
  describeNext: (stroke: Stroke) => string;
  onDone?: () => void;
  /** What the last button says, before and after the writing is done. */
  nextLabel: (isDone: boolean) => string;
  onNext: () => void;
}

/** Something to write: what it is, paper to write it on, and some help. */
export function WritingPractice({
  text,
  isGuided,
  spokenText,
  picture,
  heading,
  headingLabel,
  startMessage,
  doneMessage,
  describeNext,
  onDone,
  nextLabel,
  onNext,
}: WritingPracticeProps) {
  const [message, setMessage] = useState(startMessage);
  const [isDone, setIsDone] = useState(false);
  const [isDemo, setIsDemo] = useState(false);
  /** Goes up with each new attempt, for a clean sheet of paper. */
  const [attempt, setAttempt] = useState(0);

  // The button that led here may be gone, which leaves the keyboard nowhere.
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (document.activeElement === document.body) {
      headingRef.current?.focus({ preventScroll: true });
    }
  }, []);

  function restart(nextMessage = startMessage) {
    setMessage(nextMessage);
    setIsDone(false);
    setIsDemo(false);
    setAttempt(attempt + 1);
  }

  function showMe() {
    restart('Watch how it goes.');
    setIsDemo(true);
  }

  function handleProgress({ event, strokesDone }: WritingProgress) {
    switch (event) {
      case 'started-away':
        setMessage('Start at the yellow dot.');
        break;
      case 'lifted':
        setMessage('Carry on from where you stopped.');
        break;
      case 'strayed':
        setMessage('Almost! Start again at the yellow dot.');
        break;
      case 'finished-stroke':
        setMessage(describeNext(layOut(text).strokes[strokesDone]));
        break;
      case 'finished':
        setMessage(doneMessage);
        setIsDone(true);
        onDone?.();
    }
  }

  return (
    <>
      <div className={styles.task}>
        <div className={styles.model}>{picture}</div>
        <div className={styles.words}>
          <h2 ref={headingRef} tabIndex={-1} aria-label={headingLabel}>
            {heading}
          </h2>
          <p className={styles.message} aria-live="polite">
            {message}
          </p>
        </div>
        <SpeakButton className={styles.speak} text={spokenText} />
      </div>
      <WritingPad
        key={attempt}
        text={text}
        isGuided={isGuided}
        isDemo={isDemo}
        onProgress={handleProgress}
        onDemoEnd={() => restart('Your turn!')}
      />
      <div className={styles.actions}>
        <Button variant="outline" onClick={showMe}>
          Show me
        </Button>
        <Button variant="outline" onClick={() => restart()}>
          Start over
        </Button>
        <Button
          className={styles.next}
          variant={isDone ? 'yellow' : 'outline'}
          onClick={onNext}
        >
          {nextLabel(isDone)}
        </Button>
      </div>
    </>
  );
}
