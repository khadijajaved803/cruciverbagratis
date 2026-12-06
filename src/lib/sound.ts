// Tiny synthesized game sounds via WebAudio. No audio files, nothing to
// download: a short blip for clicks, a softer tick for typed letters and a
// small three-note chime when a puzzle is completed. The context is created
// lazily inside a user gesture (a click or a key press), so browsers allow
// it, and the on/off choice is remembered in localStorage.

const KEY = 'cg-sound';

export function soundEnabled(): boolean {
  try {
    return localStorage.getItem(KEY) !== 'off';
  } catch {
    return true;
  }
}

export function setSoundEnabled(on: boolean): void {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off');
  } catch {
    // storage unavailable; the toggle still works for the session
  }
}

let ctx: AudioContext | null = null;

function ac(): AudioContext | null {
  if (typeof window === 'undefined' || !soundEnabled()) return null;
  try {
    if (!ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function blip(freq: number, dur: number, type: OscillatorType, vol: number, when = 0): void {
  const c = ac();
  if (!c) return;
  try {
    const t = c.currentTime + when;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  } catch {
    // audio is decoration; never break the game for it
  }
}

/** Short wooden-pop click for buttons, cells and links. */
export function playClick(): void {
  blip(1400, 0.06, 'triangle', 0.07);
}

/** Softer, higher tick for a typed letter. */
export function playTick(): void {
  blip(1900, 0.04, 'sine', 0.045);
}

/** Little three-note chime when a puzzle is completed. */
export function playSuccess(): void {
  blip(660, 0.12, 'sine', 0.07);
  blip(880, 0.14, 'sine', 0.07, 0.09);
  blip(1320, 0.18, 'sine', 0.05, 0.18);
}
