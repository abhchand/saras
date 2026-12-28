import { useRef, useState, type FormEvent } from 'react';
import { normalizeName } from '../../lib/matchName';
import { Button } from '../Button/Button';
import { TextInput } from '../TextInput/TextInput';
import styles from './AnswerForm.module.css';

interface AnswerFormProps {
  label: string;
  /** Called with what was typed. It always has at least one letter. */
  onAnswer: (answer: string) => void;
  /** Marks the text as wrong, when the player can try again. */
  isWrong?: boolean;
  autoFocus?: boolean;
}

/** A text box and a Submit button for typing an answer. */
export function AnswerForm({
  label,
  onAnswer,
  isWrong = false,
  autoFocus,
}: AnswerFormProps) {
  const [text, setText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const isEmpty = normalizeName(text) === '';

  function submit(event: FormEvent) {
    event.preventDefault();
    if (isEmpty) return;
    // Typing again replaces the answer, if there is another try.
    inputRef.current?.focus();
    inputRef.current?.select();
    onAnswer(text);
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      {/* Browser suggestions and spell check would give the answer away. */}
      <TextInput
        ref={inputRef}
        className={isWrong ? styles.wrong : undefined}
        label={label}
        placeholder={label}
        value={text}
        onChange={(event) => setText(event.target.value)}
        aria-invalid={isWrong}
        autoFocus={autoFocus}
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
