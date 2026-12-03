import React, { useState } from 'react';
import { ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { IntellectaLogo } from '../common/Logo';
import { AnimatedAvatar } from '../common/AnimatedAvatar';
import { AvatarSelector } from './AvatarSelector';
import { getAgeTier, getAgeTierMeta, useUser } from '../../context/UserContext';
import { getAvatarById } from '../../data/avatars';
import { playBadgeFanfare, playSoftClick } from '../../utils/audioSynth';

const GENDER_OPTIONS = ['Girl', 'Boy', 'Non-binary', 'Prefer not to say'];

export function WelcomeModal() {
  const { createProfile, soundEnabled } = useUser();
  const [name, setName] = useState('');
  const [age, setAge] = useState(8);
  const [gender, setGender] = useState('Prefer not to say');
  const [avatarId, setAvatarId] = useState('nova');

  const tier = getAgeTier(age);
  const tierMeta = getAgeTierMeta(tier);
  const selectedAvatar = getAvatarById(avatarId);

  const handleSubmit = (e) => {
    e.preventDefault();
    playBadgeFanfare(soundEnabled);
    createProfile({
      name: name.trim() || 'Curious Explorer',
      age,
      gender,
      avatarId,
    });
  };

  return (
    <div
      className="modal-backdrop"
      style={{
        background: 'linear-gradient(135deg, rgba(237,232,255,0.96) 0%, rgba(224,249,242,0.96) 50%, rgba(255,245,217,0.96) 100%)',
      }}
    >
      <div className="modal-panel animate-pop-in" style={{ maxWidth: '860px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '1.25rem',
          }}
        >
          <IntellectaLogo size={48} />
          <span
            className="pill-badge"
            style={{ background: '#E0F9F2', color: '#145C4A', border: '1px solid #A8E8D6' }}
          >
            <ShieldCheck size={15} />
            100% Privacy-First • No Email or Password
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
            alignItems: 'center',
            background: 'var(--bg-hero)',
            borderRadius: '20px',
            padding: '1.25rem',
            border: '1.5px solid var(--border-color)',
            marginBottom: '1.5rem',
          }}
        >
          <div>
            <h1 className="font-display" style={{ fontSize: '1.75rem', marginBottom: '0.45rem' }}>
              Welcome to INTELLECTA!
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
              Tell us a little about you so we can magically adapt every story, theme, and quiz to
              your exact age—from playful picture adventures to scholar-level discoveries.
            </p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <AnimatedAvatar
              avatarId={avatarId}
              size={84}
              speechBubble={`Hi! I’m ${selectedAvatar.name}. ${selectedAvatar.catchphrase}`}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="grid-2">
            <div>
              <label
                htmlFor="welcome-name"
                style={{ display: 'block', fontWeight: 800, marginBottom: '0.4rem' }}
              >
                1. Your Nickname or First Name
              </label>
              <input
                id="welcome-name"
                type="text"
                maxLength={24}
                placeholder="e.g., Maya, Leo, Sam..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '0.8rem 1rem',
                  borderRadius: '14px',
                  border: '1.5px solid var(--border-color)',
                  fontSize: '1rem',
                  fontFamily: 'inherit',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 800, marginBottom: '0.4rem' }}>
                2. Gender <span style={{ fontWeight: 600, color: 'var(--text-muted)' }}>(Optional)</span>
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {GENDER_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      playSoftClick(soundEnabled);
                      setGender(option);
                    }}
                    className={`btn ${gender === option ? 'btn-primary' : 'btn-soft'}`}
                    style={{ minHeight: '38px', padding: '0.4rem 0.8rem', fontSize: '0.84rem' }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Age Selector 1–20 */}
          <div
            style={{
              background: 'var(--bg-surface-muted)',
              borderRadius: '18px',
              padding: '1.1rem 1.25rem',
              border: '1.5px solid var(--border-color)',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '0.65rem',
              }}
            >
              <label htmlFor="welcome-age" style={{ fontWeight: 800 }}>
                3. Select Your Age (1–20):{' '}
                <span style={{ color: 'var(--accent-primary)', fontSize: '1.15rem' }}>{age} years old</span>
              </label>
              <span className="pill-badge">
                {tierMeta.badge} {tierMeta.label} ({tierMeta.range})
              </span>
            </div>

            <input
              id="welcome-age"
              type="range"
              min={1}
              max={20}
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--accent-primary)', cursor: 'pointer' }}
            />

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.75rem' }}>
              {[
                { label: 'Ages 1–5', sampleAge: 4 },
                { label: 'Ages 6–10', sampleAge: 8 },
                { label: 'Ages 11–15', sampleAge: 13 },
                { label: 'Ages 16–20', sampleAge: 18 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    playSoftClick(soundEnabled);
                    setAge(preset.sampleAge);
                  }}
                  className={`btn ${getAgeTier(age) === getAgeTier(preset.sampleAge) ? 'btn-secondary' : 'btn-soft'}`}
                  style={{ minHeight: '36px', padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <p style={{ marginTop: '0.5rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {tierMeta.description}
            </p>
          </div>

          {/* 10 Animated Characters */}
          <div>
            <div style={{ fontWeight: 800, marginBottom: '0.55rem' }}>
              4. Choose Your Learning Companion (10 Animated Characters)
            </div>
            <AvatarSelector selectedId={avatarId} onSelect={setAvatarId} />
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              paddingTop: '0.5rem',
            }}
          >
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              You can update your age, nickname, or character anytime in Profile Settings.
            </span>
            <button type="submit" className="btn btn-primary btn-lg">
              <Sparkles size={18} />
              <span>Start Learning Journey</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default WelcomeModal;
