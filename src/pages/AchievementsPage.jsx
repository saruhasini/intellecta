import React from 'react';
import { Award, Lock, CheckCircle2, Star } from 'lucide-react';
import { BADGES } from '../data/dailyFacts';
import { useUser } from '../context/UserContext';

export function AchievementsPage({ onNavigate }) {
  const { unlockedBadges, stars, streak } = useUser();

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1.6rem' }}>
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
          <span className="pill-badge" style={{ marginBottom: '0.5rem' }}>
            <Award size={14} /> Achievements &amp; Rewards
          </span>
          <h1 className="font-display" style={{ fontSize: '1.9rem' }}>
            Your Badge Collection ({unlockedBadges.length} / {BADGES.length})
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Earn stars, keep your streak glowing, and explore all 10 categories to unlock every badge!
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div className="stat-chip stars" style={{ fontSize: '1rem', padding: '0.55rem 1rem' }}>
            <Star size={17} fill="#F5C249" color="#C4870A" />
            <span>{stars} Stars</span>
          </div>
          <div className="stat-chip streak" style={{ fontSize: '1rem', padding: '0.55rem 1rem' }}>
            <span>🔥 {streak} Day Streak</span>
          </div>
        </div>
      </div>

      <div className="grid-4">
        {BADGES.map((badge) => {
          const isUnlocked = unlockedBadges.includes(badge.id);

          return (
            <div
              key={badge.id}
              className="surface-card"
              style={{
                background: isUnlocked ? '#FFFFFF' : 'var(--bg-surface-muted)',
                borderColor: isUnlocked ? badge.color : 'var(--border-color)',
                opacity: isUnlocked ? 1 : 0.78,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.85rem',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <div
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '20px',
                      background: isUnlocked ? badge.bgSoft : '#E8E6F0',
                      border: `2px solid ${isUnlocked ? badge.color : '#D0CCE0'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2rem',
                      filter: isUnlocked ? 'none' : 'grayscale(85%)',
                    }}
                  >
                    {badge.emoji}
                  </div>

                  {isUnlocked ? (
                    <span className="pill-badge" style={{ background: '#E6F9EE', color: '#1A6B3F' }}>
                      <CheckCircle2 size={13} /> Earned
                    </span>
                  ) : (
                    <span className="pill-badge" style={{ background: '#ECEAF4', color: '#64748B' }}>
                      <Lock size={13} /> Locked
                    </span>
                  )}
                </div>

                <h3 className="font-display" style={{ fontSize: '1.12rem', marginBottom: '0.3rem' }}>
                  {badge.title}
                </h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {badge.description}
                </p>
              </div>

              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: isUnlocked ? badge.color : 'var(--text-muted)' }}>
                Goal: {badge.requirementText}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ textAlign: 'center' }}>
        <button type="button" className="btn btn-primary btn-lg" onClick={() => onNavigate('/explore')}>
          Discover More Lessons to Unlock Badges →
        </button>
      </div>
    </div>
  );
}

export default AchievementsPage;
