import React from 'react';
import { Flame, Star, Award, BookCheck } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import { LESSONS } from '../../data/lessons';

export function StreakTracker() {
  const { streak, stars, completedTopics, unlockedBadges } = useUser();

  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const todayIdx = (new Date().getDay() + 6) % 7; // Mon = 0 .. Sun = 6

  return (
    <div className="grid-4">
      <div className="surface-card" style={{ background: '#FFF5EC', borderColor: '#FFD6B8' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span style={{ fontWeight: 800, fontSize: '0.86rem', color: '#9B3D17' }}>Learning Streak</span>
          <Flame size={20} fill="#FF8A4C" color="#C94B14" />
        </div>
        <div className="font-display" style={{ fontSize: '1.75rem', fontWeight: 800, color: '#7A2B0C' }}>
          {streak} {streak === 1 ? 'Day' : 'Days'}
        </div>
        <div style={{ display: 'flex', gap: '0.3rem', marginTop: '0.55rem' }}>
          {days.map((d, i) => {
            const active = i <= todayIdx && i > todayIdx - Math.min(streak, todayIdx + 1);
            return (
              <span
                key={i}
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '9999px',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: active ? '#FF8A4C' : '#FFFFFF',
                  color: active ? '#FFFFFF' : '#9B7562',
                  border: '1px solid #FFD0B0',
                }}
              >
                {d}
              </span>
            );
          })}
        </div>
      </div>

      <div className="surface-card" style={{ background: '#FFF9E6', borderColor: '#F7DF9A' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span style={{ fontWeight: 800, fontSize: '0.86rem', color: '#8A5800' }}>Knowledge Stars</span>
          <Star size={20} fill="#F5C249" color="#C4870A" />
        </div>
        <div className="font-display" style={{ fontSize: '1.75rem', fontWeight: 800, color: '#704400' }}>
          {stars} ⭐
        </div>
        <p style={{ fontSize: '0.8rem', color: '#8F6A20', marginTop: '0.45rem' }}>
          Earn stars on every lesson &amp; quiz!
        </p>
      </div>

      <div className="surface-card" style={{ background: '#E9FBF5', borderColor: '#B3EBDC' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span style={{ fontWeight: 800, fontSize: '0.86rem', color: '#145C4A' }}>Topics Completed</span>
          <BookCheck size={20} color="#2EA689" />
        </div>
        <div className="font-display" style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F493A' }}>
          {completedTopics.length} / {LESSONS.length}
        </div>
        <div className="progress-track" style={{ height: '7px', marginTop: '0.55rem' }}>
          <div
            className="progress-fill"
            style={{ width: `${Math.round((completedTopics.length / LESSONS.length) * 100)}%` }}
          />
        </div>
      </div>

      <div className="surface-card" style={{ background: '#F2EEFF', borderColor: '#D6CCF9' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span style={{ fontWeight: 800, fontSize: '0.86rem', color: '#4B39B2' }}>Unlocked Badges</span>
          <Award size={20} color="#6B5BE2" />
        </div>
        <div className="font-display" style={{ fontSize: '1.75rem', fontWeight: 800, color: '#392899' }}>
          {unlockedBadges.length} / 8
        </div>
        <p style={{ fontSize: '0.8rem', color: '#5F4FC7', marginTop: '0.45rem' }}>
          Collect milestones across all 10 worlds!
        </p>
      </div>
    </div>
  );
}

export default StreakTracker;
