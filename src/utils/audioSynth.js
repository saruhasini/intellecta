/**
 * Gentle Web Audio API Synthesizer for INTELLECTA
 * Produces soft, child-friendly UI clicks, reward chimes, and badge fanfares
 * without requiring external audio files.
 */

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone({ freq, duration = 0.14, type = 'sine', volume = 0.08, delay = 0 }) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSoftClick(enabled = true) {
  if (!enabled) return;
  playTone({ freq: 520, duration: 0.08, type: 'sine', volume: 0.05 });
}

export function playPageChime(enabled = true) {
  if (!enabled) return;
  playTone({ freq: 440, duration: 0.12, type: 'triangle', volume: 0.05, delay: 0 });
  playTone({ freq: 554.37, duration: 0.15, type: 'triangle', volume: 0.05, delay: 0.07 });
}

export function playCorrectSound(enabled = true) {
  if (!enabled) return;
  playTone({ freq: 523.25, duration: 0.14, type: 'sine', volume: 0.08, delay: 0 });
  playTone({ freq: 659.25, duration: 0.14, type: 'sine', volume: 0.08, delay: 0.09 });
  playTone({ freq: 783.99, duration: 0.22, type: 'sine', volume: 0.09, delay: 0.18 });
}

export function playGentleTryAgain(enabled = true) {
  if (!enabled) return;
  // Warm, non-harsh encouraging double-note
  playTone({ freq: 349.23, duration: 0.14, type: 'sine', volume: 0.06, delay: 0 });
  playTone({ freq: 392.0, duration: 0.18, type: 'sine', volume: 0.05, delay: 0.11 });
}

export function playBadgeFanfare(enabled = true) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    playTone({
      freq,
      duration: idx === notes.length - 1 ? 0.35 : 0.15,
      type: 'triangle',
      volume: 0.08,
      delay: idx * 0.09,
    });
  });
}
