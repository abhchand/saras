import type { ReactNode } from 'react';
import { Link } from 'react-router';
import logo from '../../assets/saras-logo.svg';
import { Button } from '../Button/Button';
import styles from './SiteHeader.module.css';

interface SiteHeaderProps {
  backTo: string;
  backLabel: string;
  children: ReactNode;
}

/** The blue top of a page: the logo, a link back, and the page's title. */
export function SiteHeader({ backTo, backLabel, children }: SiteHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <div className={styles.bar}>
          <Link to="/" className={styles.logo}>
            <img src={logo} alt="Saras home" />
          </Link>
          <Button to={backTo} variant="outline">
            <span aria-hidden="true">‹&nbsp;</span>
            {backLabel}
          </Button>
        </div>
        {children}
      </div>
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
