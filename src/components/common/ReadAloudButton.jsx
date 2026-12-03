import React, { useEffect, useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import { isSpeechSupported, speakText, stopSpeaking } from '../../utils/speechHelper';
import { useUser } from '../../context/UserContext';
import { playSoftClick } from '../../utils/audioSynth';

export function ReadAloudButton({ text, label = 'Read to Me', prominent = false }) {
  const { ageTier, soundEnabled } = useUser();
  const [speaking, setSpeaking] = useState(false);
  const supported = isSpeechSupported();

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [text]);

  if (!supported) {
    return null;
  }

  const handleToggle = () => {
    playSoftClick(soundEnabled);
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    speakText(text, ageTier, {
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
    });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`btn ${speaking ? 'btn-primary' : 'btn-secondary'} ${prominent ? 'btn-lg' : ''}`}
      aria-pressed={speaking}
    >
      {speaking ? <Square size={18} /> : <Volume2 size={19} />}
      <span>{speaking ? 'Stop Reading' : label}</span>
    </button>
  );
}

export default ReadAloudButton;
