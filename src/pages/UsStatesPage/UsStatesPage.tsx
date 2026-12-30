import capitals from '../../assets/games/capitals.svg?raw';
import fillInTheMap from '../../assets/games/fill-in-the-map.svg?raw';
import guessTheState from '../../assets/games/guess-the-state.svg?raw';
import learningMode from '../../assets/games/learning-mode.svg?raw';
import hero from '../../assets/collections/us-states.svg';
import { CollectionPage, type CollectionGame } from '../../components';
import { usePageTitle } from '../../lib/usePageTitle';

const games: CollectionGame[] = [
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
    description: 'See a state and name its capital, or the other way around.',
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
    <CollectionPage
      name="US States"
      tagline="Pick a game, or look around the map at your own pace."
      hero={<img src={hero} alt="" />}
      games={games}
    />
  );
}
