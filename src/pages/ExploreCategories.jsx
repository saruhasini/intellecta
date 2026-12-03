import React, { useState, useEffect } from 'react';
import { Search, ArrowLeft, CheckCircle2, Clock, PlayCircle } from 'lucide-react';
import { CATEGORIES, getCategoryById } from '../data/categories';
import { LESSONS, getLessonsByCategory } from '../data/lessons';
import { useUser } from '../context/UserContext';
import { CategoryCard } from '../components/learning/CategoryCard';
import { playSoftClick } from '../utils/audioSynth';

export function ExploreCategories({ selectedCategoryId = null, onNavigate }) {
  const { ageTier, completedTopics, soundEnabled } = useUser();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCat, setActiveCat] = useState(selectedCategoryId);

  useEffect(() => {
    setActiveCat(selectedCategoryId);
  }, [selectedCategoryId]);

  const activeCategoryObj = activeCat ? getCategoryById(activeCat) : null;

  const filteredLessons = (activeCat ? getLessonsByCategory(activeCat) : LESSONS).filter((lesson) => {
    const tierContent = lesson.tiers[ageTier] || lesson.tiers['junior-discoverers'];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      tierContent.title.toLowerCase().includes(q) ||
      tierContent.subtitle.toLowerCase().includes(q) ||
      getCategoryById(lesson.categoryId).title.toLowerCase().includes(q)
    );
  });

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1.6rem' }}>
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
          {activeCat && (
            <button
              type="button"
              className="btn btn-soft"
              style={{ marginBottom: '0.65rem' }}
              onClick={() => {
                playSoftClick(soundEnabled);
                setActiveCat(null);
                onNavigate('/explore');
              }}
            >
              <ArrowLeft size={16} />
              <span>All 10 Categories</span>
            </button>
          )}
          <h1 className="font-display" style={{ fontSize: '1.9rem' }}>
            {activeCategoryObj ? `${activeCategoryObj.emoji} ${activeCategoryObj.title}` : 'Explore All 10 Categories'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            {activeCategoryObj
              ? activeCategoryObj.shortDesc
              : 'Pick a category or search any topic tailored to your age level.'}
          </p>
        </div>

        <div style={{ position: 'relative', minWidth: '260px', flex: '0 1 320px' }}>
          <Search
            size={18}
            color="var(--text-muted)"
            style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lessons or subjects..."
            aria-label="Search lessons"
            style={{
              width: '100%',
              padding: '0.7rem 1rem 0.7rem 2.5rem',
              borderRadius: '9999px',
              border: '1.5px solid var(--border-color)',
              background: 'var(--bg-surface)',
              fontFamily: 'inherit',
              fontSize: '0.94rem',
              outline: 'none',
            }}
          />
        </div>
      </div>

      {/* Category Filter Pills when viewing all */}
      {!activeCat && !searchQuery && (
        <div className="grid-categories">
          {CATEGORIES.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onSelect={(catId) => {
                setActiveCat(catId);
                onNavigate(`/explore/${catId}`);
              }}
            />
          ))}
        </div>
      )}

      {/* Matching Lessons List */}
      <section>
        <h2 className="font-display" style={{ fontSize: '1.35rem', marginBottom: '0.9rem' }}>
          {activeCategoryObj
            ? `Lessons in ${activeCategoryObj.title}`
            : searchQuery
            ? `Search Results (${filteredLessons.length})`
            : 'All Interactive Topics'}
        </h2>

        {filteredLessons.length === 0 ? (
          <div className="surface-card" style={{ textAlign: 'center', padding: '2rem' }}>
            <p style={{ fontWeight: 700, marginBottom: '0.5rem' }}>No matching topics found.</p>
            <button type="button" className="btn btn-soft" onClick={() => setSearchQuery('')}>
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid-2">
            {filteredLessons.map((lesson) => {
              const cat = getCategoryById(lesson.categoryId);
              const content = lesson.tiers[ageTier] || lesson.tiers['junior-discoverers'];
              const isDone = completedTopics.includes(lesson.id);
              const mins = lesson.readMinutes?.[ageTier] || 3;

              return (
                <div
                  key={lesson.id}
                  className="surface-card surface-card-interactive"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    borderLeft: `5px solid ${cat.color}`,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.55rem',
                      }}
                    >
                      <span className="pill-badge" style={{ background: cat.bgSoft, color: cat.color }}>
                        {cat.emoji} {cat.title}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Clock size={14} /> {mins}m
                        </span>
                        {isDone && (
                          <span className="pill-badge" style={{ background: '#E6F9EE', color: '#1A6B3F' }}>
                            <CheckCircle2 size={13} /> Done
                          </span>
                        )}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
                      <span style={{ fontSize: '2rem', lineHeight: 1 }} aria-hidden="true">
                        {lesson.emoji}
                      </span>
                      <div>
                        <h3 className="font-display" style={{ fontSize: '1.16rem', marginBottom: '0.25rem' }}>
                          {content.title}
                        </h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                          {content.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        playSoftClick(soundEnabled);
                        onNavigate(`/topic/${lesson.id}`);
                      }}
                    >
                      <span>Read Lesson</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-soft"
                      onClick={() => {
                        playSoftClick(soundEnabled);
                        onNavigate(`/quiz/${lesson.id}`);
                      }}
                    >
                      <PlayCircle size={16} />
                      <span>Take Quiz</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default ExploreCategories;
