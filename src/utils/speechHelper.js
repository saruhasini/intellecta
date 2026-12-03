/**
 * Web Speech API Helper for INTELLECTA ("Read to Me")
 * Adapts speech rate and pitch gently based on age tier.
 */

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking() {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speech errors gracefully
  }
}

export function speakText(text, ageTier = 'junior-discoverers', callbacks = {}) {
  if (!isSpeechSupported() || !text) {
    callbacks.onEnd?.();
    return false;
  }

  stopSpeaking();

  const utterance = new SpeechSynthesisUtterance(text);

  // Calibrate pace and warmth by age tier
  if (ageTier === 'early-explorers') {
    utterance.rate = 0.86;
    utterance.pitch = 1.12;
  } else if (ageTier === 'junior-discoverers') {
    utterance.rate = 0.94;
    utterance.pitch = 1.05;
  } else {
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
  }

  // Prefer a clear English voice if available
  const voices = window.speechSynthesis.getVoices();
  const preferredVoice =
    voices.find((v) => v.lang.startsWith('en') && /natural|google|samantha|aria|jenny/i.test(v.name)) ||
    voices.find((v) => v.lang.startsWith('en'));
  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  utterance.onstart = () => callbacks.onStart?.();
  utterance.onend = () => callbacks.onEnd?.();
  utterance.onerror = () => callbacks.onEnd?.();

  window.speechSynthesis.speak(utterance);
  return true;
}
