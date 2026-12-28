import { getUsStateHints, withoutAnswer } from '../../data/usStateHints';
import {
  usStateCapitals,
  usStateNames,
  usStates,
  type UsState,
} from '../../data/usStates';
import { isCloseEnough } from '../../lib/matchName';
import { pickChoices } from '../../lib/pickChoices';
import { shuffle } from '../../lib/shuffle';

/** What the player has to name. The card shows the other one. */
export type Target = 'capital' | 'state';

export interface Question {
  state: UsState;
  /** Four names to pick from in Easy mode, one of them right. */
  choices: string[];
  hints: string[];
}

export function getAnswer(state: UsState, target: Target): string {
  return target === 'capital' ? state.capital : state.name;
}

function getAllAnswers(target: Target): string[] {
  return target === 'capital' ? usStateCapitals : usStateNames;
}

export function getHints(state: UsState, target: Target): string[] {
  const hints = getUsStateHints(state);
  if (target === 'capital') {
    // The others are about the state, which this player can already see.
    hints.push(`The capital starts with ${state.capital[0]}.`);
  }
  return withoutAnswer(hints, getAnswer(state, target));
}

/** One question for each state, in random order. */
export function createQuestions(target: Target): Question[] {
  return shuffle(usStates).map((state) => ({
    state,
    choices: pickChoices(getAnswer(state, target), getAllAnswers(target)),
    hints: shuffle(getHints(state, target)),
  }));
}

/** Whether a typed answer is right, allowing for small spelling slips. */
export function isTypedAnswerRight(
  typed: string,
  state: UsState,
  target: Target,
): boolean {
  return isCloseEnough(typed, getAnswer(state, target), getAllAnswers(target));
}
