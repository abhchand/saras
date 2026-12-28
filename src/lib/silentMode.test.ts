import { afterEach, beforeEach, expect, test, vi } from 'vitest';

const play = vi.fn(() => Promise.resolve());
const FakeAudio = vi.fn(
  class {
    play = play;
  },
);

async function load() {
  vi.resetModules();
  return (await import('./silentMode')).playInSilentMode;
}

beforeEach(() => {
  vi.stubGlobal('Audio', FakeAudio);
});

afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

test('marks the page as playing media, and reuses one silent clip', async () => {
  const audioSession = { type: 'auto' };
  vi.stubGlobal('navigator', { audioSession });
  const playInSilentMode = await load();

  playInSilentMode();
  playInSilentMode();
  expect(audioSession.type).toBe('playback');
  expect(FakeAudio).toHaveBeenCalledOnce();
  expect(play).toHaveBeenCalledTimes(2);
});

test('does nothing in a browser without audio sessions', async () => {
  vi.stubGlobal('navigator', {});
  (await load())();
  expect(FakeAudio).not.toHaveBeenCalled();
});

test('carries on when the clip is blocked', async () => {
  vi.stubGlobal('navigator', { audioSession: { type: 'auto' } });
  play.mockRejectedValueOnce(new Error('blocked'));
  const playInSilentMode = await load();
  expect(playInSilentMode).not.toThrow();
});
