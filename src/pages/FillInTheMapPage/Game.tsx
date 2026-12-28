import { useEffect, useRef, useState } from 'react';
import {
  Button,
  focusUsState,
  ScoreBadge,
  Toast,
  UsStateMap,
  type ToastMessage,
} from '../../components';
import { usStateNames, usStates } from '../../data/usStates';
import { isCloseEnough } from '../../lib/matchName';
import { AnswerPopup } from './AnswerPopup';
import styles from './FillInTheMapPage.module.css';
import { getLooks } from './looks';

interface GameProps {
  /** Whether this follows another game, so the focus has to come back here. */
  isReplay: boolean;
  onPlayAgain: () => void;
}

export function Game({ isReplay, onPlayAgain }: GameProps) {
  /** Abbreviations of the states named so far. */
  const [named, setNamed] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [hasStopped, setHasStopped] = useState(false);
  const introRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const total = usStates.length;
  const missed = total - named.length;
  const isFinished = hasStopped || missed === 0;

  useEffect(() => {
    if (isReplay) introRef.current?.focus();
  }, [isReplay]);

  useEffect(() => {
    if (isFinished) headingRef.current?.focus();
  }, [isFinished]);

  function close() {
    if (!selected) return;
    // So the Tab key carries on from this state, not from the top of the page.
    focusUsState(selected);
    setSelected(null);
  }

  function answer(text: string) {
    const state = usStates.find((state) => state.abbreviation === selected);
    if (!state || !isCloseEnough(text, state.name, usStateNames)) return false;

    setNamed([...named, state.abbreviation]);
    setToast({ id: state.abbreviation, text: `Correct! That’s ${state.name}.` });
    close();
    return true;
  }

  function finish() {
    setSelected(null);
    setToast(null);
    setHasStopped(true);
  }

  const score = <ScoreBadge correct={named.length} answered={total} />;

  return (
    <>
      {isFinished ? (
        <div className={styles.bar}>
          <div className={styles.summary}>
            <h2 ref={headingRef} tabIndex={-1}>
              Great work!
            </h2>
            <p>
              You named {named.length} of {total} states.
            </p>
          </div>
          <ul className={styles.key}>
            <li className={styles.keyNamed}>You named {named.length}</li>
            {missed > 0 && (
              <li className={styles.keyMissed}>You missed {missed}</li>
            )}
          </ul>
          <Button onClick={onPlayAgain}>Play again</Button>
          {score}
        </div>
      ) : (
        <div className={styles.bar}>
          <p ref={introRef} className={styles.intro} tabIndex={-1}>
            Click a state and type its name.
          </p>
          <Button variant="outline" onClick={finish}>
            Finish now
          </Button>
          {score}
        </div>
      )}
      <UsStateMap
        looks={getLooks(named, selected, isFinished)}
        onSelect={setSelected}
        onDeselect={close}
        popup={<AnswerPopup key={selected} onAnswer={answer} onClose={close} />}
        hint={
          !isFinished && (
            <p className={styles.hint}>
              Tap a state, then type its name here. Slide the map to see more.
            </p>
          )
        }
        overlay={<Toast message={toast} onHide={() => setToast(null)} />}
      />
    </>
  );
}
