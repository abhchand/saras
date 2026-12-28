import { useEffect } from 'react';
import styles from './Toast.module.css';

const VISIBLE_MS = 2000;

export interface ToastMessage {
  /** Different for each message, so the same words can show twice in a row. */
  id: string;
  text: string;
}

interface ToastProps {
  message: ToastMessage | null;
  /** Called when the message has been up long enough. */
  onHide: () => void;
}

/**
 * Good news that shows for a moment. It never takes a click or the focus, so
 * players can carry on. Keep it on the page even with no message, because
 * screen readers only read out changes to something already there.
 */
export function Toast({ message, onHide }: ToastProps) {
  const id = message?.id;
  useEffect(() => {
    if (id === undefined) return;
    const timer = setTimeout(onHide, VISIBLE_MS);
    return () => clearTimeout(timer);
    // Only a new message restarts the clock, not a new `onHide`.
  }, [id]);

  return (
    <div className={styles.area} role="status">
      {message && (
        <p className={styles.toast}>
          <svg viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="18" r="18" />
            <path d="M10 18.5L16 24.5L26.5 12.5" />
          </svg>
          {message.text}
        </p>
      )}
    </div>
  );
}
