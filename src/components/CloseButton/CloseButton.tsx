import styles from './CloseButton.module.css';

interface CloseButtonProps {
  /** Red stands out more, for closing something that fills the screen. */
  variant?: 'plain' | 'red';
  onClick: () => void;
}

/** An X that closes something. */
export function CloseButton({ variant = 'plain', onClick }: CloseButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.close} ${styles[variant]}`}
      aria-label="Close"
      onClick={onClick}
    >
      <svg viewBox="0 0 18 18" aria-hidden="true">
        <path d="M3 3L15 15M15 3L3 15" />
      </svg>
    </button>
  );
}
