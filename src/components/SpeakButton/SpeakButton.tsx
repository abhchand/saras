import { useEffect, useRef, useState } from 'react';
import { canSpeak, speak, stopSpeaking } from '../../lib/speech';
import styles from './SpeakButton.module.css';

interface SpeakButtonProps {
  /** What to read out loud. */
  text: string;
  className?: string;
}

/**
 * A speaker that reads some text out loud, and lights up while it does. Shows
 * nothing in a browser that can't speak.
 */
export function SpeakButton({ text, className }: SpeakButtonProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const isActive = useRef(false);

  // Leaving the page shouldn't leave the voice talking.
  useEffect(
    () => () => {
      if (isActive.current) stopSpeaking();
    },
    [],
  );

  if (!canSpeak()) return null;

  function handleClick() {
    speak(text, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => {
        isActive.current = false;
        setIsSpeaking(false);
      },
    });
    isActive.current = true;
  }

  const classes = [styles.speak, isSpeaking && styles.speaking, className]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      aria-label={`Hear ${text}`}
      onClick={handleClick}
    >
      <svg viewBox="0 0 26 26" aria-hidden="true">
        <path className={styles.speaker} d="M3.5 10v6h4l5.5 4.5v-15L7.5 10z" />
        <path d="M17 10q2 3 0 6" />
        {isSpeaking && <path d="M20.5 6.5q4.5 6.5 0 13" />}
      </svg>
    </button>
  );
}
