import { Button } from '../../components';
import styles from './HomePage.module.css';

export function HomePage() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.content}>
          <p className={styles.siteName}>Saras</p>
          <h1 className={styles.title}>What do you want to learn today?</h1>
        </div>
      </header>
      <main className={styles.content}>
        <p>This is some sample text in our theme colors. More games are on the way!</p>
        <Button to="/us-states" className={styles.play}>
          Play US States
        </Button>
        <ul className={styles.panels}>
          <li className={`${styles.panel} ${styles.purple}`}>Deep purple</li>
          <li className={`${styles.panel} ${styles.blue}`}>Rich blue</li>
          <li className={`${styles.panel} ${styles.yellow}`}>Sunny yellow</li>
          <li className={`${styles.panel} ${styles.cyan}`}>Light cyan</li>
        </ul>
      </main>
    </>
  );
}
