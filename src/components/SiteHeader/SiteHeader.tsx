import type { ReactNode } from 'react';
import { Button } from '../Button/Button';
import { CurvedHeader } from '../CurvedHeader/CurvedHeader';
import { Logo } from '../Logo/Logo';
import styles from './SiteHeader.module.css';

interface SiteHeaderProps {
  backTo: string;
  backLabel: string;
  children: ReactNode;
}

/** The blue top of a page: the logo, a link back, and the page's title. */
export function SiteHeader({ backTo, backLabel, children }: SiteHeaderProps) {
  return (
    <CurvedHeader color="blue">
      <div className={styles.bar}>
        <Logo />
        <Button to={backTo} variant="outline">
          <span aria-hidden="true">‹&nbsp;</span>
          {backLabel}
        </Button>
      </div>
      {children}
    </CurvedHeader>
  );
}
