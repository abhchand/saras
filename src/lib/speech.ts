import { playInSilentMode } from './silentMode';

/** Ends the speech under way, if there is any. */
let endCurrent: (() => void) | null = null;

/** Names that voices get wrong as written, spelled the way they sound. */
const PRONUNCIATIONS: Partial<Record<string, string>> = {
  // The capital of South Dakota, which isn't said like the French name.
  Pierre: 'Peer',
  // "St." can be read as "Street".
  'St. Paul': 'Saint Paul',
};

/** Whether this browser can read text out loud. */
export function canSpeak() {
  return 'speechSynthesis' in globalThis;
}

interface SpeakOptions {
  /** The voice was heard to start. Not called on a device with no voices. */
  onStart: () => void;
  /** The speech finished, failed or was stopped. Called once. */
  onEnd: () => void;
}

/**
 * Reads text out loud in the device's own voice, instead of anything already
 * being read. Call it inside a click, or iPhones won't speak.
 */
export function speak(text: string, { onStart, onEnd }: SpeakOptions) {
  stopSpeaking();

  const utterance = new SpeechSynthesisUtterance(
    PRONUNCIATIONS[text] ?? text,
  );
  utterance.lang = 'en-US';
  // A little slower than normal, so that new names are easy to follow.
  utterance.rate = 0.85;

  // Browsers differ on which events follow a cancel, and some send them late,
  // so stopping ends the speech here and any later events are ignored.
  const end = () => {
    if (endCurrent !== end) return;
    endCurrent = null;
    onEnd();
  };
  utterance.onstart = () => {
    if (endCurrent === end) onStart();
  };
  utterance.onend = end;
  utterance.onerror = end;

  endCurrent = end;
  playInSilentMode();
  speechSynthesis.speak(utterance);
}

/** Stops whatever is being read out loud. */
export function stopSpeaking() {
  if (!endCurrent) return;
  endCurrent();
  speechSynthesis.cancel();
}
