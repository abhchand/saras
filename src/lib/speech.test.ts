import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { canSpeak, speak, stopSpeaking } from './speech';

class FakeUtterance {
  onstart = () => {};
  onend = () => {};
  onerror = () => {};
  constructor(public text: string) {}
}

const synthesis = {
  speak: vi.fn<(utterance: FakeUtterance) => void>(),
  cancel: vi.fn(),
};

function start(text: string) {
  const options = { onStart: vi.fn(), onEnd: vi.fn() };
  speak(text, options);
  return { ...options, utterance: synthesis.speak.mock.lastCall![0] };
}

beforeEach(() => {
  vi.stubGlobal('speechSynthesis', synthesis);
  vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
});

afterEach(() => {
  stopSpeaking();
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

test('reports when speech starts and ends', () => {
  const { utterance, onStart, onEnd } = start('Arkansas');
  expect(utterance.text).toBe('Arkansas');
  expect(onStart).not.toHaveBeenCalled();

  utterance.onstart();
  expect(onStart).toHaveBeenCalledOnce();
  expect(onEnd).not.toHaveBeenCalled();

  utterance.onend();
  expect(onEnd).toHaveBeenCalledOnce();
});

test.each([
  ['Pierre', 'Peer'],
  ['St. Paul', 'Saint Paul'],
])('says %s as %s', (name, spoken) => {
  expect(start(name).utterance.text).toBe(spoken);
});

test('ends when the browser reports an error', () => {
  const { utterance, onEnd } = start('Arkansas');
  utterance.onerror();
  expect(onEnd).toHaveBeenCalledOnce();
});

test('new speech replaces the old, whose late events are ignored', () => {
  const first = start('Arkansas');
  const second = start('Illinois');
  expect(synthesis.cancel).toHaveBeenCalledOnce();
  expect(first.onEnd).toHaveBeenCalledOnce();

  first.utterance.onstart();
  first.utterance.onend();
  expect(first.onStart).not.toHaveBeenCalled();
  expect(first.onEnd).toHaveBeenCalledOnce();
  expect(second.onEnd).not.toHaveBeenCalled();
});

test('stopping ends the speech, and does nothing when there is none', () => {
  stopSpeaking();
  expect(synthesis.cancel).not.toHaveBeenCalled();

  const { onEnd } = start('Arkansas');
  stopSpeaking();
  expect(synthesis.cancel).toHaveBeenCalledOnce();
  expect(onEnd).toHaveBeenCalledOnce();
});

test('knows when the browser has no speech', () => {
  expect(canSpeak()).toBe(true);
  vi.unstubAllGlobals();
  expect(canSpeak()).toBe(false);
});
