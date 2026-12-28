import { useState } from 'react';
import { SiteHeader, UsStateMap, type StateLook } from '../../components';
import { usStates } from '../../data/usStates';
import { usePageTitle } from '../../lib/usePageTitle';
import styles from './LearningModePage.module.css';
import { StateCard } from './StateCard';

const looks = Object.fromEntries(
  usStates.map(({ abbreviation }): [string, StateLook] => [
    abbreviation,
    'labeled',
  ]),
);

export function LearningModePage() {
  usePageTitle('Learning Mode');
  const [selected, setSelected] = useState<string | null>(null);
  const state = usStates.find(({ abbreviation }) => abbreviation === selected);

  return (
    <>
      <SiteHeader backTo="/us-states" backLabel="All games">
        <h1 className={styles.title}>Learning Mode</h1>
      </SiteHeader>
      <main className={styles.main}>
        <p className={styles.intro}>
          Pick any state to learn about it.
          <span className={styles.slideHint}> Slide the map to see more.</span>
        </p>
        <UsStateMap looks={looks} onSelect={setSelected} />
      </main>
      {state && <StateCard state={state} onClose={() => setSelected(null)} />}
    </>
  );
}
