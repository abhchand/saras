// 1/20 of a second of silence, as a WAV file.
const SILENCE = `data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACA${'gICA'.repeat(133)}`;

let clip: HTMLAudioElement | null = null;

/**
 * Lets speech be heard on an iPhone in Silent Mode, which otherwise mutes it.
 * Safari follows Silent Mode for web page sounds but not for media such as
 * videos, so this marks the page as playing media. Call it inside a click, just
 * before speaking. Does nothing in browsers without `audioSession`, which is
 * only in Safari and other iPhone browsers.
 */
export function playInSilentMode() {
  const { audioSession } = navigator as { audioSession?: { type: string } };
  if (!audioSession) return;

  audioSession.type = 'playback';
  // The change takes effect once some media plays.
  clip ??= new Audio(SILENCE);
  clip.play().catch(() => {
    // Without it, the voice still works when Silent Mode is off.
  });
}
