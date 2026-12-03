import React from 'react';
import { AVATARS } from '../../data/avatars';
import { AnimatedAvatar } from '../common/AnimatedAvatar';
import { useUser } from '../../context/UserContext';
import { playSoftClick } from '../../utils/audioSynth';

export function AvatarSelector({ selectedId, onSelect }) {
  const { soundEnabled } = useUser();

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(112px, 1fr))',
        gap: '0.75rem',
      }}
    >
      {AVATARS.map((avatar) => {
        const isSelected = selectedId === avatar.id;
        return (
          <button
            key={avatar.id}
            type="button"
            onClick={() => {
              playSoftClick(soundEnabled);
              onSelect(avatar.id);
            }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.7rem 0.45rem',
              borderRadius: '18px',
              border: isSelected ? `2.5px solid ${avatar.accent}` : '1.5px solid var(--border-color)',
              background: isSelected ? avatar.bgSoft : 'var(--bg-surface)',
              boxShadow: isSelected ? 'var(--shadow-sm)' : 'none',
              transition: 'all 0.18s ease',
            }}
          >
            <AnimatedAvatar avatarId={avatar.id} size={58} animate={isSelected} />
            <span style={{ fontWeight: 800, fontSize: '0.88rem', color: 'var(--text-primary)' }}>
              {avatar.name}
            </span>
            <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)', textAlign: 'center' }}>
              {avatar.role}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default AvatarSelector;
