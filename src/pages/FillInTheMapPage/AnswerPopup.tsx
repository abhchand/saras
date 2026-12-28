import { useState } from 'react';
import { AnswerForm, CloseButton } from '../../components';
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
        <CloseButton onClick={onClose} />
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
