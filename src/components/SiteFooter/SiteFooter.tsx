import styles from './SiteFooter.module.css';

/** The bottom of every page: who made the site. */
export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      made with{' '}
      <span className={styles.heart} role="img" aria-label="love">
        ❤
      </span>{' '}
      by{' '}
      <a href="http://abhchand.me" target="_blank" rel="noopener">
        abhchand
      </a>
    </footer>
  );
}
