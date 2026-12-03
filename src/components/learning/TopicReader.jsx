import React, { useState } from 'react';
import {
  Sparkles,
  Clock,
  CalendarCheck,
  Lightbulb,
  HelpCircle,
  BookMarked,
  HeartHandshake,
  CheckCircle2,
} from 'lucide-react';
import { getCategoryById } from '../../data/categories';
import { useUser } from '../../context/UserContext';
import { ReadAloudButton } from '../common/ReadAloudButton';
import { AnimatedAvatar } from '../common/AnimatedAvatar';
import { WhatDidYouLearn } from './WhatDidYouLearn';
import { playSoftClick } from '../../utils/audioSynth';

export function TopicReader({ lesson, onStartQuiz }) {
  const { ageTier, profile, completedTopics, markTopicCompleted, soundEnabled } = useUser();
  const [revealBrainTeaser, setRevealBrainTeaser] = useState(false);

  if (!lesson) return null;

  const category = getCategoryById(lesson.categoryId);
  const content = lesson.tiers[ageTier] || lesson.tiers['junior-discoverers'];
  const minutes = lesson.readMinutes?.[ageTier] || 3;
  const isCompleted = completedTopics.includes(lesson.id);

  const readAloudPayload = [
    content.title,
    content.subtitle,
    ...content.body,
    'What did you learn?',
    ...content.summary,
  ].join('. ');

  return (
    <article style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Visual Header & Illustration Banner */}
      <div
        className="surface-card"
        style={{
          background: `linear-gradient(135deg, ${category.bgSoft} 0%, #FFFFFF 65%, var(--brand-gold-soft) 100%)`,
          borderTop: `6px solid ${category.color}`,
          padding: ageTier === 'early-explorers' ? '2rem' : '1.65rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '1rem',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
            <span className="pill-badge" style={{ background: '#FFFFFF', color: category.color }}>
              {category.emoji} {category.title}
            </span>
            <span className="pill-badge" style={{ background: 'var(--bg-surface-muted)', color: 'var(--text-secondary)' }}>
              <Clock size={14} /> {minutes} min read
            </span>
            {lesson.publishedDate && (
              <span className="pill-badge" style={{ background: '#E0F9F2', color: '#145C4A' }}>
                <CalendarCheck size={14} /> Published {lesson.publishedDate}
              </span>
            )}
            {isCompleted && (
              <span className="pill-badge" style={{ background: '#E6F9EE', color: '#1A6B3F' }}>
                <CheckCircle2 size={14} /> Completed
              </span>
            )}
          </div>

          <ReadAloudButton
            text={readAloudPayload}
            label={ageTier === 'early-explorers' ? 'Read Story to Me' : 'Read Aloud'}
            prominent={ageTier === 'early-explorers'}
          />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: '1.25rem',
            alignItems: 'center',
          }}
        >
          <div>
            <h1
              className="font-display"
              style={{
                fontSize: ageTier === 'early-explorers' ? '2rem' : '1.75rem',
                marginBottom: '0.45rem',
              }}
            >
              {content.title}
            </h1>
            <p style={{ fontSize: '1.04rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              {content.subtitle}
            </p>
            {lesson.verifiedSource && (
              <p style={{ marginTop: '0.45rem', fontSize: '0.82rem', color: '#145C4A', fontWeight: 700 }}>
                Source Verification: {lesson.verifiedSource}
              </p>
            )}
          </div>

          {/* Custom Visual Emblem Illustration */}
          <div
            className="avatar-float"
            style={{
              width: ageTier === 'early-explorers' ? '104px' : '88px',
              height: ageTier === 'early-explorers' ? '104px' : '88px',
              borderRadius: '28px',
              background: '#FFFFFF',
              border: `2px solid ${category.color}`,
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: ageTier === 'early-explorers' ? '3.4rem' : '2.8rem',
            }}
            aria-hidden="true"
          >
            {lesson.emoji}
          </div>
        </div>
      </div>

      {/* Key Highlighted Takeaways */}
      <div className="surface-card" style={{ background: 'var(--bg-surface-muted)' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontWeight: 800,
            marginBottom: '0.75rem',
            color: 'var(--accent-primary)',
          }}
        >
          <Sparkles size={18} />
          <span>Key Highlights</span>
        </div>
        <div className="grid-3">
          {content.takeaways.map((point, idx) => (
            <div
              key={idx}
              style={{
                background: '#FFFFFF',
                borderRadius: 'var(--radius-sm)',
                padding: '0.9rem 1rem',
                border: '1.5px solid var(--border-color)',
                fontSize: '0.92rem',
                fontWeight: 600,
                display: 'flex',
                gap: '0.55rem',
                alignItems: 'flex-start',
              }}
            >
              <span
                style={{
                  minWidth: '24px',
                  height: '24px',
                  borderRadius: '9999px',
                  background: category.bgSoft,
                  color: category.color,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '0.78rem',
                }}
              >
                {idx + 1}
              </span>
              <span>{point}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Age-Appropriate Lesson Body */}
      <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        {content.body.map((paragraph, idx) => (
          <p
            key={idx}
            style={{
              fontSize: ageTier === 'early-explorers' ? '1.12rem' : '1.02rem',
              lineHeight: ageTier === 'early-explorers' ? 1.75 : 1.7,
              color: 'var(--text-primary)',
            }}
          >
            {paragraph}
          </p>
        ))}

        {/* Age-Tier Signature Callout */}
        {ageTier === 'early-explorers' && content.adultTip && (
          <div className="callout-box callout-tip" style={{ marginTop: '0.35rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, marginBottom: '0.35rem' }}>
              <HeartHandshake size={19} />
              <span>Adult-Assisted Tip</span>
            </div>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.55 }}>{content.adultTip}</p>
          </div>
        )}

        {ageTier === 'junior-discoverers' && content.characterHint && (
          <div
            className="callout-box callout-bubble"
            style={{
              marginTop: '0.35rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <AnimatedAvatar avatarId={profile?.avatarId || 'nova'} size={62} />
            <div style={{ flex: 1, minWidth: '220px' }}>
              <div style={{ fontWeight: 800, marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Lightbulb size={17} />
                <span>Companion Clue</span>
              </div>
              <p style={{ fontSize: '0.95rem' }}>{content.characterHint}</p>
            </div>
          </div>
        )}

        {ageTier === 'knowledge-seekers' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.35rem' }}>
            {content.howAndWhy && (
              <div className="callout-box callout-deep">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 800, marginBottom: '0.3rem' }}>
                  <BookMarked size={18} />
                  <span>How &amp; Why Deeper Dive</span>
                </div>
                <p style={{ fontSize: '0.95rem' }}>{content.howAndWhy}</p>
              </div>
            )}

            {content.brainTeaser && (
              <div className="callout-box callout-bubble">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 800, marginBottom: '0.35rem' }}>
                  <HelpCircle size={18} />
                  <span>Brain-Teaser Puzzle</span>
                </div>
                <p style={{ fontWeight: 600, marginBottom: '0.65rem' }}>{content.brainTeaser.question}</p>
                {revealBrainTeaser ? (
                  <p
                    className="animate-pop-in"
                    style={{
                      background: '#FFFFFF',
                      padding: '0.7rem 0.9rem',
                      borderRadius: '10px',
                      border: '1px solid #BFE1FF',
                      fontWeight: 700,
                    }}
                  >
                    {content.brainTeaser.answer}
                  </p>
                ) : (
                  <button
                    type="button"
                    className="btn btn-soft"
                    onClick={() => {
                      playSoftClick(soundEnabled);
                      setRevealBrainTeaser(true);
                    }}
                  >
                    Reveal Answer
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {ageTier === 'young-scholars' && content.analyticalDeepDive && (
          <div className="callout-box callout-verified" style={{ marginTop: '0.35rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 800, marginBottom: '0.3rem' }}>
              <BookMarked size={18} />
              <span>Analytical Perspective</span>
            </div>
            <p style={{ fontSize: '0.94rem' }}>{content.analyticalDeepDive}</p>
          </div>
        )}
      </div>

      {/* What Did You Learn Summary + Take Topic Quiz CTA */}
      <WhatDidYouLearn
        summaryPoints={content.summary}
        isCompleted={isCompleted}
        onMarkRead={() => {
          playSoftClick(soundEnabled);
          markTopicCompleted(lesson.id, 10);
        }}
        onTakeQuiz={() => {
          playSoftClick(soundEnabled);
          onStartQuiz();
        }}
      />
    </article>
  );
}

export default TopicReader;
