import hero from '../../assets/collections/letters-and-writing.svg?raw';
import learnTheLetters from '../../assets/games/learn-the-letters.svg?raw';
import learnTheWords from '../../assets/games/learn-the-words.svg?raw';
import {
  CollectionPage,
  InlineSvg,
  type CollectionGame,
} from '../../components';
import { usePageTitle } from '../../lib/usePageTitle';
import styles from './LettersAndWritingPage.module.css';

const games: CollectionGame[] = [
  {
    name: 'Learn the Letters',
    description:
      'Trace a letter, then write it on your own. Big letters and small ones.',
    picture: learnTheLetters,
    to: '/letters-and-writing/learn-the-letters',
  },
  {
    name: 'Learn the Words',
    description: 'See a picture, hear the word and write it, letter by letter.',
    picture: learnTheWords,
    to: '/letters-and-writing/learn-the-words',
  },
];

export function LettersAndWritingPage() {
  usePageTitle('Letters & Writing');

  return (
    <CollectionPage
      name="Letters & Writing"
      tagline="Pick a game and start writing."
      hero={<InlineSvg className={styles.hero} svg={hero} />}
      games={games}
    />
  );
}
