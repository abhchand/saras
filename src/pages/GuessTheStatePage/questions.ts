import { getUsStateHints, withoutAnswer } from '../../data/usStateHints';
import { usStateNames, usStates, type UsState } from '../../data/usStates';
import { pickChoices } from '../../lib/pickChoices';
import { shuffle } from '../../lib/shuffle';

export interface Question {
  state: UsState;
  /** Four state names to pick from in Easy mode, one of them right. */
  choices: string[];
  hints: string[];
}

export function getHints(state: UsState): string[] {
  return withoutAnswer(
    [`The capital is ${state.capital}.`, ...getUsStateHints(state)],
    state.name,
  );
}

/** One question for each state, in random order. */
export function createQuestions(): Question[] {
  return shuffle(usStates).map((state) => ({
    state,
    choices: pickChoices(state.name, usStateNames),
    hints: shuffle(getHints(state)),
  }));
}
