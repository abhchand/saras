import data from './us-states.json';

export interface UsState {
  name: string;
  abbreviation: string;
  nickname: string;
  capital: string;
  largestCities: string[];
  funFacts: string[];
}

export const usStates: UsState[] = data;

export const usStateNames = usStates.map((state) => state.name);

export const usStateCapitals = usStates.map((state) => state.capital);
