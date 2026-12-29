// Muteable Web Audio API sound effects (no external MP3 files required)

let audioCtx: AudioContext | null = null;
let mutedState = false;

export function setSoundMuted(muted: boolean) {
  mutedState = muted;
}

export function isSoundMuted(): boolean {
  return mutedState;
}

function getContext(): AudioContext | null {
  if (typeof window === 'undefined' || mutedState) return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  duration: number,
  type: OscillatorType,
  startOffset: number,
  gainPeak: number
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
  gain.gain.setValueAtTime(0.0001, ctx.currentTime + startOffset);
  gain.gain.exponentialRampToValueAtTime(gainPeak, ctx.currentTime + startOffset + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startOffset + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + startOffset);
  osc.stop(ctx.currentTime + startOffset + duration + 0.02);
}

/** Soft ascending chime for correct answers and completed targets */
export function playCorrectSound() {
  const ctx = getContext();
  if (!ctx) return;
  playTone(ctx, 587.33, 0.16, 'sine', 0, 0.09); // D5
  playTone(ctx, 880.0, 0.24, 'sine', 0.09, 0.08); // A5
}

/** Gentle low thud for wrong answers or blocked actions */
export function playWrongSound() {
  const ctx = getContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(195, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.18);
  gain.gain.setValueAtTime(0.001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.11, ctx.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.22);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.24);
}

/** Short triumphant arpeggio fanfare for level-ups & daily rewards */
export function playFanfareSound() {
  const ctx = getContext();
  if (!ctx) return;
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
  notes.forEach((n, idx) => {
    playTone(ctx, n, idx === notes.length - 1 ? 0.36 : 0.16, 'triangle', idx * 0.085, 0.08);
  });
}

/** Subtle crisp tap */
export function playTapSound() {
  const ctx = getContext();
  if (!ctx) return;
  playTone(ctx, 420, 0.045, 'sine', 0, 0.03);
}
