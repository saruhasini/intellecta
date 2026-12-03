import React from 'react';
import { BarChart3, CheckCircle2, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { LESSONS, getLessonsByCategory } from '../data/lessons';
import { useUser } from '../context/UserContext';
import { StreakTracker } from '../components/dashboard/StreakTracker';

export function MyProgressPage({ onNavigate }) {
  const { completedTopics, quizScores, ageTier } = useUser();
  const totalPct = Math.round((completedTopics.length / LESSONS.length) * 100);

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      <div className="surface-card" style={{ background: 'var(--bg-hero)' }}>
        <span className="pill-badge" style={{ marginBottom: '0.5rem' }}>
          <BarChart3 size={14} /> Learning Progress Tracker
        </span>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div>
            <h1 className="font-display" style={{ fontSize: '1.9rem' }}>
              My Progress Dashboard
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              You have completed {completedTopics.length} of {LESSONS.length} topics ({totalPct}% overall mastery).
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => onNavigate('/explore')}>
            <span>Continue Learning</span>
            <ArrowRight size={17} />
          </button>
        </div>
        <div className="progress-track" style={{ marginTop: '1rem', height: '14px' }}>
          <div className="progress-fill" style={{ width: `${totalPct}%` }} />
        </div>
      </div>

      <StreakTracker />

      <section>
        <h2 className="font-display" style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>
          Completed Topics by Category (All 10 Worlds)
        </h2>

        <div className="grid-2">
          {CATEGORIES.map((category) => {
            const lessons = getLessonsByCategory(category.id);
            const doneCount = lessons.filter((l) => completedTopics.includes(l.id)).length;
            const catPct = Math.round((doneCount / lessons.length) * 100);

            return (
              <div
                key={category.id}
                className="surface-card"
                style={{ borderLeft: `5px solid ${category.color}`, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    <span style={{ fontSize: '1.45rem' }} aria-hidden="true">
                      {category.emoji}
                    </span>
                    <h3 className="font-display" style={{ fontSize: '1.08rem' }}>
                      {category.title}
                    </h3>
                  </div>
                  <span className="pill-badge" style={{ background: category.bgSoft, color: category.color }}>
                    {doneCount}/{lessons.length} ({catPct}%)
                  </span>
                </div>

                <div className="progress-track" style={{ height: '8px' }}>
                  <div className="progress-fill" style={{ width: `${catPct}%`, background: category.color }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {lessons.map((lesson) => {
                    const content = lesson.tiers[ageTier] || lesson.tiers['junior-discoverers'];
                    const isDone = completedTopics.includes(lesson.id);
                    const scoreInfo = quizScores[lesson.id];

                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => onNavigate(`/topic/${lesson.id}`)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.6rem',
                          padding: '0.55rem 0.75rem',
                          borderRadius: '10px',
                          border: '1px solid var(--border-color)',
                          background: isDone ? '#F2FBF6' : 'var(--bg-surface-muted)',
                          textAlign: 'left',
                        }}
                      >
                        <span style={{ fontWeight: 700, fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                          {isDone ? <CheckCircle2 size={15} color="#2B8A57" /> : <span>{lesson.emoji}</span>}
                          <span>{content.title}</span>
                        </span>
                        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                          {scoreInfo ? `Best: ${scoreInfo.bestScore}/${scoreInfo.total}` : isDone ? 'Read' : 'Open →'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default MyProgressPage;
