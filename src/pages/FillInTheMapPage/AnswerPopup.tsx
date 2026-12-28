import { useState } from 'react';
import { AnswerForm } from '../../components';
import styles from './FillInTheMapPage.module.css';

interface AnswerPopupProps {
  /** Checks an answer, and returns whether it was right. */
  onAnswer: (answer: string) => boolean;
  onClose: () => void;
}

export function AnswerPopup({ onAnswer, onClose }: AnswerPopupProps) {
  const [isWrong, setIsWrong] = useState(false);
  const [isBouncing, setIsBouncing] = useState(false);

  function answer(text: string) {
    if (onAnswer(text)) return;
    setIsWrong(true);
    setIsBouncing(true);
  }

  return (
    <div
      className={`${styles.popup} ${isBouncing ? styles.bouncing : ''}`}
      onAnimationEnd={() => setIsBouncing(false)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose();
      }}
    >
      <div className={styles.popupTop}>
        <p className={isWrong ? styles.tryAgain : undefined} role="status">
          {isWrong ? 'Not quite. Try again!' : 'Which state is this?'}
        </p>
        <button
          type="button"
          className={styles.close}
          aria-label="Close"
          onClick={onClose}
        >
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <path d="M3 3L15 15M15 3L3 15" />
          </svg>
        </button>
      </div>
      <AnswerForm
        label="Type its name"
        isWrong={isWrong}
        onAnswer={answer}
        autoFocus
      />
    </div>
  );
}
