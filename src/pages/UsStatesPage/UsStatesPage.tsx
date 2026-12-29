import capitals from '../../assets/games/capitals.svg?raw';
import fillInTheMap from '../../assets/games/fill-in-the-map.svg?raw';
import guessTheState from '../../assets/games/guess-the-state.svg?raw';
import learningMode from '../../assets/games/learning-mode.svg?raw';
import hero from '../../assets/collections/us-states.svg';
import { Button, InlineSvg, SiteHeader } from '../../components';
import { usePageTitle } from '../../lib/usePageTitle';
import styles from './UsStatesPage.module.css';

interface Game {
  name: string;
  description: string;
  picture: string;
  to: string;
  /** What its button says, if not "Play". */
  action?: string;
}

const games: Game[] = [
  {
    name: 'Guess the State',
    description:
      'See a state’s outline and a few facts, then work out which state it is.',
    picture: guessTheState,
    to: '/us-states/guess-the-state',
  },
  {
    name: 'Fill in the Map',
    description: 'Click a state on the empty map and type its name.',
    picture: fillInTheMap,
    to: '/us-states/fill-in-the-map',
  },
  {
    name: 'Guess the Capitals',
    description:
      'See a state and name its capital, or the other way around.',
    picture: capitals,
    to: '/us-states/guess-the-capitals',
  },
  {
    name: 'Learning Mode',
    description:
      'Choose any state on the map to read about it. No score, no rush.',
    picture: learningMode,
    to: '/us-states/learning-mode',
    action: 'Explore',
  },
];

export function UsStatesPage() {
  usePageTitle('US States');

  return (
    <>
      <SiteHeader backTo="/" backLabel="Home">
        <div className={styles.intro}>
          <div className={styles.titles}>
            <h1 className={styles.title}>US States</h1>
            <p>Pick a game, or look around the map at your own pace.</p>
          </div>
          <img className={styles.hero} src={hero} alt="" />
        </div>
      </SiteHeader>
      <main className={styles.main}>
        <table className={styles.games}>
          <thead>
            <tr>
              <td />
              <th scope="col">Game</th>
              <th scope="col">What you do</th>
              <td />
            </tr>
          </thead>
          <tbody>
            {games.map(({ name, description, picture, to, action = 'Play' }) => (
              <tr key={name}>
                <td className={styles.picture}>
                  <InlineSvg svg={picture} />
                </td>
                <th className={styles.name} scope="row">
                  {name}
                </th>
                <td className={styles.description}>{description}</td>
                <td className={styles.action}>
                  <Button
                    to={to}
                    variant="purple"
                    aria-label={`${action} ${name}`}
                  >
                    {action}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </>
  );
}
