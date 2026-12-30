import hero from '../../assets/collections/math.svg?raw';
import basicArithmetic from '../../assets/games/basic-arithmetic.svg?raw';
import {
  CollectionPage,
  InlineSvg,
  type CollectionGame,
} from '../../components';
import { usePageTitle } from '../../lib/usePageTitle';
import styles from './MathPage.module.css';

const games: CollectionGame[] = [
  {
    name: 'Basic Arithmetic',
    description:
      'Solve one problem at a time. Choose what to practice, then type each answer.',
    picture: basicArithmetic,
    to: '/math/basic-arithmetic',
  },
];

export function MathPage() {
  usePageTitle('Math');

  return (
    <CollectionPage
      name="Math"
      tagline="Pick a game and play with numbers."
      hero={<InlineSvg className={styles.hero} svg={hero} />}
      games={games}
    />
  );
}
