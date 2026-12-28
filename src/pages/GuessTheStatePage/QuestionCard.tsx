import { useState, type FormEvent } from 'react';
import {
  Button,
  ChoiceButtons,
  Dialog,
  InlineSvg,
  TextInput,
  UsMap,
} from '../../components';
import { getUsStateOutline } from '../../data/usStateOutlines';
import type { UsState } from '../../data/usStates';
import { normalizeName } from '../../lib/matchName';
import styles from './GuessTheStatePage.module.css';
import type { Mode } from './ModePicker';

const MAP_LABEL = 'Map of the US with the mystery state highlighted';

interface QuestionCardProps {
  mode: Mode;
  state: UsState;
  choices: string[];
  hints: string[];
  onGuess: (answer: string) => void;
}

export function QuestionCard({
  mode,
  state,
  choices,
  hints,
  onGuess,
}: QuestionCardProps) {
  const [hintCount, setHintCount] = useState(0);
  const [isMapOpen, setIsMapOpen] = useState(false);

  return (
    <div className={styles.question}>
      <InlineSvg
        className={styles.outline}
        svg={getUsStateOutline(state.abbreviation)}
        label="Outline of the mystery state, with a dot at its capital"
      />
      <div className={styles.side}>
        <button
          type="button"
          className={styles.mapButton}
          onClick={() => setIsMapOpen(true)}
        >
          <span className={styles.smallMap}>
            <UsMap label={MAP_LABEL} highlighted={state.abbreviation} />
          </span>
          Click to enlarge
        </button>
        <Button
          disabled={hintCount === hints.length}
          onClick={() => setHintCount(hintCount + 1)}
        >
          Give me a hint
        </Button>
      </div>
      <div className={styles.answer}>
        <ul className={styles.hints} aria-live="polite">
          {hints.slice(0, hintCount).map((hint) => (
            <li key={hint}>{hint}</li>
          ))}
        </ul>
        <h2>Which state is this?</h2>
        {mode === 'easy' ? (
          <ChoiceButtons
            label="Which state is this?"
            choices={choices}
            onChoose={onGuess}
          />
        ) : (
          <TypedAnswer onGuess={onGuess} />
        )}
      </div>
      {isMapOpen && (
        <Dialog title="Where is it?" onClose={() => setIsMapOpen(false)}>
          <div className={styles.largeMap}>
            <UsMap label={MAP_LABEL} highlighted={state.abbreviation} />
          </div>
        </Dialog>
      )}
    </div>
  );
}

function TypedAnswer({ onGuess }: { onGuess: (answer: string) => void }) {
  const [text, setText] = useState('');
  const isEmpty = normalizeName(text) === '';

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!isEmpty) onGuess(text);
  }

  return (
    <form className={styles.typed} onSubmit={submit}>
      {/* Browser suggestions and spell check would give the answer away. */}
      <TextInput
        label="Type the state’s name"
        placeholder="Type the state’s name"
        value={text}
        onChange={(event) => setText(event.target.value)}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
      />
      <Button type="submit" variant="purple" disabled={isEmpty}>
        Submit
      </Button>
    </form>
  );
}
