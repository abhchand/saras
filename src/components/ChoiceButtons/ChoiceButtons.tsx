import { stopSpeaking } from '../../lib/speech';
import { SpeakButton } from '../SpeakButton/SpeakButton';
import styles from './ChoiceButtons.module.css';

interface ChoiceButtonsProps {
  /** Read out as the name of the group. */
  label: string;
  choices: readonly string[];
  onChoose: (choice: string) => void;
}

/** A grid of answers to pick one from, each with a speaker to hear it first. */
export function ChoiceButtons({
  label,
  choices,
  onChoose,
}: ChoiceButtonsProps) {
  return (
    <div className={styles.choices} role="group" aria-label={label}>
      {choices.map((choice) => (
        <div key={choice} className={styles.choice}>
          <button
            type="button"
            className={styles.name}
            onClick={() => {
              stopSpeaking();
              onChoose(choice);
            }}
          >
            {choice}
          </button>
          <SpeakButton className={styles.speak} text={choice} />
        </div>
      ))}
    </div>
  );
}
