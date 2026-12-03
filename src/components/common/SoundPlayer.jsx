import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import { playSoftClick } from '../../utils/audioSynth';

export function SoundPlayer({ compact = false }) {
  const { soundEnabled, toggleSound } = useUser();

  const handleToggle = () => {
    const next = !soundEnabled;
    toggleSound();
    if (next) playSoftClick(true);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="btn btn-soft"
      aria-label={soundEnabled ? 'Mute gentle sound effects' : 'Enable gentle sound effects'}
      title={soundEnabled ? 'Sounds On' : 'Sounds Off'}
      style={{
        padding: compact ? '0.45rem 0.7rem' : '0.55rem 0.95rem',
        minHeight: '40px',
        fontSize: '0.86rem',
      }}
    >
      {soundEnabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
      {!compact && <span>{soundEnabled ? 'Sounds On' : 'Muted'}</span>}
    </button>
  );
}

export default SoundPlayer;
