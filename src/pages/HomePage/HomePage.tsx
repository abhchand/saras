import countries from '../../assets/collections/countries.svg?raw';
import lettersAndWriting from '../../assets/collections/letters-and-writing.svg?raw';
import math from '../../assets/collections/math.svg?raw';
import planets from '../../assets/collections/planets.svg?raw';
import usStates from '../../assets/collections/us-states.svg?raw';
import hero from '../../assets/home-hero.svg';
import { Badge, CollectionCard, CurvedHeader, Logo } from '../../components';
import { usePageTitle } from '../../lib/usePageTitle';
import styles from './HomePage.module.css';

export function HomePage() {
  usePageTitle();

  return (
    <>
      <CurvedHeader color="purple">
        <div className={styles.intro}>
          <div className={styles.titles}>
            <Logo />
            <p className={styles.tagline}>Learning games for curious kids</p>
            <h1 className={styles.title}>What do you want to learn today?</h1>
          </div>
          <img className={styles.hero} src={hero} alt="" />
        </div>
      </CurvedHeader>
      <main className={styles.content}>
        <p className={styles.ages}>
          <Badge>Ages 5 and up</Badge>
        </p>
        <div className={styles.collections}>
          <CollectionCard
            name="US States"
            description="All 50, from Alabama to Wyoming"
            picture={usStates}
            color="blue"
            to="/us-states"
          />
          <CollectionCard
            name="Planets"
            description="Eight worlds that circle the Sun"
            picture={planets}
            color="purple"
          />
          <CollectionCard
            name="Math"
            description="Add, subtract, multiply and divide"
            picture={math}
            color="yellow"
            to="/math"
          />
          <CollectionCard
            name="Countries of the World"
            description="Find them all around the globe"
            picture={countries}
            color="cyan"
          />
          <CollectionCard
            name="Letters & Writing"
            description="Practice your letters, then write whole words"
            picture={lettersAndWriting}
            color="lavender"
            to="/letters-and-writing"
            isWide
          />
        </div>
      </main>
    </>
  );
}
