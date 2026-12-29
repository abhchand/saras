import { useState } from 'react';
import { SiteHeader } from '../../components';
import { usePageTitle } from '../../lib/usePageTitle';
import styles from './FillInTheMapPage.module.css';
import { Game } from './Game';

export function FillInTheMapPage() {
  usePageTitle('Fill in the Map');
  const [gamesPlayed, setGamesPlayed] = useState(0);

  return (
    <>
      <SiteHeader backTo="/us-states" backLabel="All games">
        <h1 className={styles.title}>Fill in the Map</h1>
      </SiteHeader>
      <main className={styles.main}>
        <Game
          key={gamesPlayed}
          isReplay={gamesPlayed > 0}
          onPlayAgain={() => setGamesPlayed(gamesPlayed + 1)}
        />
      </main>
    </>
  );
}
