import { Dialog, InlineSvg, SpeakButton } from '../../components';
import { getUsStateOutline } from '../../data/usStateOutlines';
import type { UsState } from '../../data/usStates';
import styles from './LearningModePage.module.css';

interface StateCardProps {
  state: UsState;
  onClose: () => void;
}

/** Everything we know about a state, in a pop-up window. */
export function StateCard({ state, onClose }: StateCardProps) {
  const { name, abbreviation, nickname, capital, largestCities, funFacts } =
    state;

  return (
    <Dialog
      title={name}
      besideTitle={<SpeakButton className={styles.speak} text={name} />}
      size="narrow"
      onClose={onClose}
    >
      <div className={styles.card}>
        <div className={styles.picture}>
          <InlineSvg
            className={styles.outline}
            svg={getUsStateOutline(abbreviation)}
            label={`Outline of ${name}, with a dot at its capital`}
          />
          <p>The dot is {capital}, the capital.</p>
        </div>
        <div>
          <p className={styles.nickname}>{nickname}</p>
          <dl className={styles.details}>
            <div>
              <dt>Abbreviation</dt>
              <dd>{abbreviation}</dd>
            </div>
            <div>
              <dt>Capital</dt>
              <dd>{capital}</dd>
            </div>
            <div>
              <dt>
                {largestCities.length === 1 ? 'Largest City' : 'Largest Cities'}
              </dt>
              <dd>{largestCities.join(', ')}</dd>
            </div>
          </dl>
          <h3 className={styles.factsTitle}>Fun facts</h3>
          <ul className={styles.facts}>
            {funFacts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </div>
    </Dialog>
  );
}
