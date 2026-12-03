import React from 'react';
import { Compass, Sparkles, ArrowRight, Flame } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { getAvatarById } from '../data/avatars';
import { CATEGORIES } from '../data/categories';
import { AnimatedAvatar } from '../components/common/AnimatedAvatar';
import { StreakTracker } from '../components/dashboard/StreakTracker';
import { DailyChallenge } from '../components/dashboard/DailyChallenge';
import { CategoryCard } from '../components/learning/CategoryCard';

export function HomeDashboard({ onNavigate }) {
  const { profile, ageTier, ageTierMeta } = useUser();
  const avatar = getAvatarById(profile?.avatarId || 'nova');

  const greetingByTier = {
    'early-explorers': `Yay! Ready to play & discover, ${profile?.name || 'Friend'}?`,
    'junior-discoverers': `Welcome back, ${profile?.name || 'Explorer'}! What shall we uncover today?`,
    'knowledge-seekers': `Hey ${profile?.name || 'Seeker'} — pick a challenge and level up your knowledge.`,
    'young-scholars': `Welcome back, ${profile?.name || 'Scholar'}. Your curated briefings and quizzes are ready.`,
  };

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--section-gap)' }}>
      {/* Hero Banner */}
      <section className="hero-banner">
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
            <span className="pill-badge">
              {ageTierMeta.badge} {ageTierMeta.label} ({ageTierMeta.range})
            </span>
            <span className="pill-badge" style={{ background: '#FFFFFF', color: '#2EA689' }}>
              <Sparkles size={14} /> Age-Adapted Just for You
            </span>
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: ageTier === 'early-explorers' ? '2.15rem' : '1.95rem',
              marginBottom: '0.65rem',
            }}
          >
            {greetingByTier[ageTier]}
          </h1>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '1.35rem', maxWidth: '580px' }}>
            {ageTierMeta.description}. Explore 10 colorful worlds of knowledge, listen to stories,
            and earn stars with zero pressure!
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => onNavigate('/explore')}
            >
              <Compass size={19} />
              <span>Explore 10 Categories</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-lg"
              onClick={() => onNavigate('/daily-challenge')}
            >
              <Flame size={19} />
              <span>Daily Knowledge Hub</span>
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <AnimatedAvatar
            avatarId={avatar.id}
            size={ageTier === 'early-explorers' ? 124 : 108}
            speechBubble={
              ageTier === 'young-scholars'
                ? `${avatar.name}: "${avatar.catchphrase}"`
                : `Hi ${profile?.name || 'Friend'}! ${avatar.catchphrase}`
            }
          />
        </div>
      </section>

      {/* Gamification Stats */}
      <StreakTracker />

      {/* Daily Fact + Topic of the Day */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.9rem' }}>
          <h2 className="font-display" style={{ fontSize: '1.45rem' }}>
            Today’s Discovery Highlights
          </h2>
          <button
            type="button"
            className="btn btn-soft"
            onClick={() => onNavigate('/daily-challenge')}
          >
            Open Daily Hub →
          </button>
        </div>
        <DailyChallenge
          onOpenTopic={(topicId) => onNavigate(`/topic/${topicId}`)}
          onOpenDailyQuiz={() => onNavigate('/daily-challenge')}
        />
      </section>

      {/* Featured Categories Preview */}
      <section>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '1rem' }}>
          <div>
            <h2 className="font-display" style={{ fontSize: '1.45rem' }}>
              Learning Worlds (All 10 Categories)
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              Every category adapts automatically to your age ({profile?.age || 8} years old).
            </p>
          </div>
          <button
            type="button"
            className="btn btn-soft"
            onClick={() => onNavigate('/explore')}
          >
            View All Lessons →
          </button>
        </div>

        <div className="grid-categories">
          {CATEGORIES.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onSelect={(catId) => onNavigate(`/explore/${catId}`)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomeDashboard;
