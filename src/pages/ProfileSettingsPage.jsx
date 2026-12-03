import React, { useState } from 'react';
import { Settings, Save, Bell, Volume2, RotateCcw, CheckCircle2, ShieldCheck } from 'lucide-react';
import { getAgeTier, getAgeTierMeta, useUser } from '../context/UserContext';
import { AvatarSelector } from '../components/onboarding/AvatarSelector';
import { AnimatedAvatar } from '../components/common/AnimatedAvatar';
import { playBadgeFanfare, playSoftClick } from '../utils/audioSynth';

const GENDER_OPTIONS = ['Girl', 'Boy', 'Non-binary', 'Prefer not to say'];

export function ProfileSettingsPage() {
  const {
    profile,
    updateProfile,
    soundEnabled,
    toggleSound,
    remindersEnabled,
    setRemindersEnabled,
    resetProgress,
  } = useUser();

  const [name, setName] = useState(profile?.name || '');
  const [age, setAge] = useState(profile?.age || 8);
  const [gender, setGender] = useState(profile?.gender || 'Prefer not to say');
  const [avatarId, setAvatarId] = useState(profile?.avatarId || 'nova');
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [reminderFeedback, setReminderFeedback] = useState('');

  const previewTier = getAgeTier(age);
  const previewMeta = getAgeTierMeta(previewTier);

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || 'Explorer',
      age,
      gender,
      avatarId,
    });
    playBadgeFanfare(soundEnabled);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleReminderToggle = async () => {
    playSoftClick(soundEnabled);
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setReminderFeedback('Browser notifications are unavailable in this browser.');
      return;
    }

    if (remindersEnabled) {
      setRemindersEnabled(false);
      setReminderFeedback('Study reminders turned off.');
      return;
    }

    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      setRemindersEnabled(true);
      setReminderFeedback('Daily learning reminders enabled!');
    } else {
      setRemindersEnabled(false);
      setReminderFeedback('Permission not granted. Check browser site settings to enable notifications.');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '880px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div
        className="surface-card"
        style={{
          background: 'var(--bg-hero)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div>
          <span className="pill-badge" style={{ marginBottom: '0.45rem' }}>
            <Settings size={14} /> Profile &amp; Age-Tier Preferences
          </span>
          <h1 className="font-display" style={{ fontSize: '1.85rem' }}>
            Profile Settings
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Change your age (1–20) anytime to immediately test and switch between all 4 adaptive learning themes!
          </p>
        </div>

        <AnimatedAvatar avatarId={avatarId} size={88} />
      </div>

      <form onSubmit={handleSave} className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.3rem' }}>
        <div className="grid-2">
          <div>
            <label htmlFor="settings-name" style={{ display: 'block', fontWeight: 800, marginBottom: '0.4rem' }}>
              Nickname / Name
            </label>
            <input
              id="settings-name"
              type="text"
              maxLength={24}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                borderRadius: '12px',
                border: '1.5px solid var(--border-color)',
                fontFamily: 'inherit',
                fontSize: '1rem',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 800, marginBottom: '0.4rem' }}>
              Gender (Optional)
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {GENDER_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    playSoftClick(soundEnabled);
                    setGender(opt);
                  }}
                  className={`btn ${gender === opt ? 'btn-primary' : 'btn-soft'}`}
                  style={{ minHeight: '38px', padding: '0.35rem 0.75rem', fontSize: '0.84rem' }}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            background: 'var(--bg-surface-muted)',
            padding: '1.1rem 1.25rem',
            borderRadius: '16px',
            border: '1.5px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
            <label htmlFor="settings-age" style={{ fontWeight: 800 }}>
              Age (1–20): <span style={{ color: 'var(--accent-primary)' }}>{age} years old</span>
            </label>
            <span className="pill-badge">
              {previewMeta.badge} {previewMeta.label} ({previewMeta.range})
            </span>
          </div>

          <input
            id="settings-age"
            type="range"
            min={1}
            max={20}
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--accent-primary)', cursor: 'pointer' }}
          />
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.45rem' }}>
            {previewMeta.description}
          </p>
        </div>

        <div>
          <div style={{ fontWeight: 800, marginBottom: '0.55rem' }}>Character Companion</div>
          <AvatarSelector selectedId={avatarId} onSelect={setAvatarId} />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.8rem' }}>
          {savedNotice ? (
            <span className="pill-badge" style={{ background: '#E6F9EE', color: '#1A6B3F' }}>
              <CheckCircle2 size={16} /> Profile updated! Theme &amp; content adapted.
            </span>
          ) : (
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <ShieldCheck size={15} color="#2EA689" /> Saved locally on this device only.
            </span>
          )}

          <button type="submit" className="btn btn-primary btn-lg">
            <Save size={18} />
            <span>Save Changes</span>
          </button>
        </div>
      </form>

      {/* Audio & Notification Controls */}
      <div className="grid-2">
        <div className="surface-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <Volume2 size={22} color="var(--accent-primary)" />
            <div>
              <div style={{ fontWeight: 800 }}>Gentle UI &amp; Reward Sounds</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Soft Web Audio chimes for answers &amp; badges
              </div>
            </div>
          </div>
          <button type="button" className={`btn ${soundEnabled ? 'btn-secondary' : 'btn-soft'}`} onClick={toggleSound}>
            {soundEnabled ? 'On' : 'Off'}
          </button>
        </div>

        <div className="surface-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <Bell size={22} color="#2EA689" />
              <div>
                <div style={{ fontWeight: 800 }}>Browser Study Reminders</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Only requests permission when clicked
                </div>
              </div>
            </div>
            <button type="button" className={`btn ${remindersEnabled ? 'btn-secondary' : 'btn-soft'}`} onClick={handleReminderToggle}>
              {remindersEnabled ? 'Enabled' : 'Enable'}
            </button>
          </div>
          {reminderFeedback && (
            <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {reminderFeedback}
            </p>
          )}
        </div>
      </div>

      {/* Reset Local Data */}
      <div className="surface-card" style={{ borderColor: '#FFD6D6', background: '#FFF9F9' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <div>
            <div style={{ fontWeight: 800, color: '#8A1C1C' }}>Start Fresh / Reset Local Profile</div>
            <p style={{ fontSize: '0.84rem', color: '#7A3E3E' }}>
              Clears your saved profile, stars, streak, and badges from browser LocalStorage and re-opens onboarding.
            </p>
          </div>

          {confirmReset ? (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="button" className="btn btn-soft" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn"
                style={{ background: '#D93838', color: '#FFF' }}
                onClick={resetProgress}
              >
                Confirm Reset
              </button>
            </div>
          ) : (
            <button type="button" className="btn btn-soft" onClick={() => setConfirmReset(true)}>
              <RotateCcw size={16} />
              <span>Reset Profile</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfileSettingsPage;
