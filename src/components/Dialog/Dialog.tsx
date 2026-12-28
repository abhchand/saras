import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { CloseButton } from '../CloseButton/CloseButton';
import styles from './Dialog.module.css';

interface DialogProps {
  title: string;
  /** Shown right after the title, such as a button that reads it out loud. */
  besideTitle?: ReactNode;
  /** Narrow suits text, which is hard to read in long lines. */
  size?: 'wide' | 'narrow';
  onClose: () => void;
  children: ReactNode;
}

/**
 * A pop-up window, open for as long as it is rendered. The Close button, the
 * Escape key and a click outside all call `onClose`.
 */
export function Dialog({
  title,
  besideTitle,
  size = 'wide',
  onClose,
  children,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  // A layout effect, because its cleanup runs while the dialog is still in the
  // page. Any later and the browser wouldn't put the focus back.
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    // Closing, not just removing it, puts focus back where it was.
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className={`${styles.dialog} ${styles[size]}`}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // The content covers the dialog, so this is a click on the backdrop.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.title}>
            <h2>{title}</h2>
            {besideTitle}
          </div>
          <CloseButton variant="red" onClick={onClose} />
        </div>
        {children}
      </div>
    </dialog>
  );
}
