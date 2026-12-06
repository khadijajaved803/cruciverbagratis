// Tiny synthesized game sounds via WebAudio. No audio files, nothing to
// download: a keyboard key-press "thock" for clicks and typed letters (a
// short filtered-noise click plus a low thump, like a physical key, not a
// ringing tone) and a small three-note chime when a puzzle is completed.
// The context is created lazily inside a user gesture (a click or a key
// press), so browsers allow it, and the on/off choice is remembered in
// localStorage.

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

/** A physical keyboard key press: a short filtered-noise click (the
 * switch) plus a low, fast-decaying thump (the keycap bottoming out).
 * No pure tone, so it never rings like a bell. */
function keyPress(vol: number, when = 0): void {
  const c = ac();
  if (!c) return;
  try {
    const t = c.currentTime + when;
    // The switch click: a 30ms burst of noise through a bandpass.
    const len = Math.max(1, Math.floor(c.sampleRate * 0.03));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = c.createBufferSource();
    src.buffer = buf;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1100;
    bp.Q.value = 0.8;
    const ng = c.createGain();
    ng.gain.setValueAtTime(vol * 0.9, t);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    src.connect(bp);
    bp.connect(ng);
    ng.connect(c.destination);
    src.start(t);
    src.stop(t + 0.04);
    // The thock body: a low thump that decays in 60ms.
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'sine';
    o.frequency.value = 170;
    g.gain.setValueAtTime(vol * 0.7, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + 0.08);
  } catch {
    // audio is decoration; never break the game for it
  }
}

/** Keyboard key press for buttons, cells and links. Loud and clear. */
export function playClick(): void {
  keyPress(0.35);
}

/** Lighter key press for a typed letter. */
export function playTick(): void {
  keyPress(0.2);
}

/** Little three-note chime when a puzzle is completed. */
export function playSuccess(): void {
  blip(660, 0.12, 'sine', 0.07);
  blip(880, 0.14, 'sine', 0.07, 0.09);
  blip(1320, 0.18, 'sine', 0.05, 0.18);
}
