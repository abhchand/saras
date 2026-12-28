import type { ReactNode } from 'react';
import styles from './CurvedHeader.module.css';

interface CurvedHeaderProps {
  color: 'purple' | 'blue';
  children: ReactNode;
}

/** A colored band across the top of a page, with a curved bottom edge. */
export function CurvedHeader({ color, children }: CurvedHeaderProps) {
  return (
    <header className={`${styles.header} ${styles[color]}`}>
      <div className={styles.content}>{children}</div>
      <svg
        className={styles.curve}
        viewBox="0 0 1280 56"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 56V40Q640 -28 1280 40V56Z" />
      </svg>
    </header>
  );
}
