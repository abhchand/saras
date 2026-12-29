import { Button } from '../../components';
import { usePageTitle } from '../../lib/usePageTitle';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  usePageTitle('Page not found');

  return (
    <main className={styles.page}>
      <h1>We can't find that page</h1>
      <Button to="/">Go home</Button>
    </main>
  );
}
