import React from 'react';
import {
  Globe,
  Atom,
  Landmark,
  Trophy,
  BookOpen,
  Newspaper,
  Compass,
  Leaf,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { getLessonsByCategory } from '../../data/lessons';
import { useUser } from '../../context/UserContext';
import { playSoftClick } from '../../utils/audioSynth';

const ICON_MAP = {
  Globe,
  Atom,
  Landmark,
  Trophy,
  BookOpen,
  Newspaper,
  Compass,
  Leaf,
  Rocket,
  Sparkles,
};

export function CategoryCard({ category, onSelect }) {
  const { completedTopics, ageTier, soundEnabled } = useUser();
  const lessons = getLessonsByCategory(category.id);
  const doneCount = lessons.filter((l) => completedTopics.includes(l.id)).length;
  const pct = lessons.length > 0 ? Math.round((doneCount / lessons.length) * 100) : 0;

  const IconComponent = ICON_MAP[category.icon] || BookOpen;
  const isEarly = ageTier === 'early-explorers';

  return (
    <button
      type="button"
      onClick={() => {
        playSoftClick(soundEnabled);
        onSelect(category.id);
      }}
      className="surface-card surface-card-interactive"
      style={{
        textAlign: 'left',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '0.95rem',
        width: '100%',
        borderTop: `5px solid ${category.color}`,
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '0.75rem',
          }}
        >
          <div
            style={{
              width: isEarly ? '58px' : '48px',
              height: isEarly ? '58px' : '48px',
              borderRadius: isEarly ? '20px' : '14px',
              background: category.bgSoft,
              color: category.color,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: isEarly ? '1.75rem' : '1.4rem',
            }}
          >
            {isEarly ? (
              <span aria-hidden="true">{category.emoji}</span>
            ) : (
              <IconComponent size={24} color={category.color} />
            )}
          </div>

          <span
            className="pill-badge"
            style={{
              background: category.bgSoft,
              color: category.color,
              fontSize: '0.76rem',
            }}
          >
            {doneCount}/{lessons.length} done
          </span>
        </div>

        <h3
          className="font-display"
          style={{
            fontSize: isEarly ? '1.25rem' : '1.1rem',
            marginBottom: '0.35rem',
            color: 'var(--text-primary)',
          }}
        >
          {category.title}
        </h3>

        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
          {category.shortDesc}
        </p>
      </div>

      <div>
        <div className="progress-track" style={{ height: '8px', marginBottom: '0.45rem' }}>
          <div
            className="progress-fill"
            style={{
              width: `${pct}%`,
              background: category.color,
            }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.8rem',
            fontWeight: 700,
            color: category.color,
          }}
        >
          <span>{lessons.length} interactive topics</span>
          <span>Explore →</span>
        </div>
      </div>
    </button>
  );
}

export default CategoryCard;
