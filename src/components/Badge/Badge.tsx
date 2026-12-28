import type { ReactNode } from 'react';
import styles from './Badge.module.css';

interface BadgeProps {
  /** Use `outline` on a colored background. It takes on the text color. */
  variant?: 'filled' | 'outline';
  children: ReactNode;
}

/** A small label, such as "Coming soon". */
export function Badge({ variant = 'filled', children }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant]}`}>{children}</span>
  );
}
