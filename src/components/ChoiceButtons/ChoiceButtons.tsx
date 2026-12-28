import { Button } from '../Button/Button';
import styles from './ChoiceButtons.module.css';

interface ChoiceButtonsProps {
  /** Read out as the name of the group. */
  label: string;
  choices: readonly string[];
  onChoose: (choice: string) => void;
}

/** A grid of answers to pick one from. */
export function ChoiceButtons({
  label,
  choices,
  onChoose,
}: ChoiceButtonsProps) {
  return (
    <div className={styles.choices} role="group" aria-label={label}>
      {choices.map((choice) => (
        <Button
          key={choice}
          variant="outline"
          onClick={() => onChoose(choice)}
        >
          {choice}
        </Button>
      ))}
    </div>
  );
}
