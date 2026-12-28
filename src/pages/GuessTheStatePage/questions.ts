import { usStates, type UsState } from '../../data/usStates';
import { shuffle } from '../../lib/shuffle';
import { getHints } from './hints';

export interface Question {
  state: UsState;
  /** Four state names to pick from in Easy mode, one of them right. */
  choices: string[];
  hints: string[];
}

const WRONG_CHOICES = 3;

/** One question for each state, in random order. */
export function createQuestions(): Question[] {
  return shuffle(usStates).map((state) => {
    const others = usStates.filter((other) => other !== state);
    const wrong = shuffle(others).slice(0, WRONG_CHOICES);
    return {
      state,
      choices: shuffle([state, ...wrong]).map(({ name }) => name),
      hints: shuffle(getHints(state)),
    };
  });
}
