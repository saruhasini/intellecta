import React, { useState } from 'react';
import { Star, ArrowRight, RotateCcw, CheckCircle2, Sparkles, Heart } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import { AnimatedAvatar } from '../common/AnimatedAvatar';
import {
  playSoftClick,
  playCorrectSound,
  playGentleTryAgain,
  playBadgeFanfare,
} from '../../utils/audioSynth';

export function QuizEngine({
  questions = [],
  title = 'Knowledge Check',
  onFinish,
  onBackToLesson,
  onExploreMore,
}) {
  const { profile, soundEnabled, ageTier } = useUser();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [earnedStars, setEarnedStars] = useState(0);

  if (!questions || questions.length === 0) {
    return (
      <div className="surface-card">
        <p>No quiz questions found for this topic yet.</p>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const hasAnswered = selectedIndex !== null;
  const isCorrect = selectedIndex === currentQ.correctIndex;

  const handleSelectOption = (idx) => {
    if (hasAnswered) return;
    setSelectedIndex(idx);
    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
      playCorrectSound(soundEnabled);
    } else {
      playGentleTryAgain(soundEnabled);
    }
  };

  const handleNext = () => {
    playSoftClick(soundEnabled);
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
    } else {
      const starsWon = onFinish ? onFinish(score, questions.length) : score * 5 + 5;
      setEarnedStars(starsWon || 0);
      setFinished(true);
      playBadgeFanfare(soundEnabled);
    }
  };

  const handleRetry = () => {
    playSoftClick(soundEnabled);
    setCurrentIndex(0);
    setSelectedIndex(null);
    setScore(0);
    setFinished(false);
    setEarnedStars(0);
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const cheerMessage =
      pct === 100
        ? 'Amazing! You nailed every single question!'
        : pct >= 60
        ? 'Awesome effort! Your brain grew stronger today!'
        : 'Wonderful try! Every discovery starts with curiosity!';

    return (
      <div
        className="surface-card animate-pop-in"
        style={{
          textAlign: 'center',
          padding: '2.25rem 1.5rem',
          background: 'var(--bg-hero)',
        }}
      >
        <div className="animate-celebrate" style={{ display: 'inline-block', marginBottom: '0.75rem' }}>
          <AnimatedAvatar
            avatarId={profile?.avatarId || 'nova'}
            size={96}
            speechBubble={cheerMessage}
          />
        </div>

        <h2 className="font-display" style={{ fontSize: '1.85rem', marginBottom: '0.5rem' }}>
          Quiz Complete!
        </h2>
        <p style={{ fontSize: '1.08rem', color: 'var(--text-secondary)', marginBottom: '1.35rem' }}>
          You answered <strong>{score}</strong> out of <strong>{questions.length}</strong> questions
          thoughtfully ({pct}%).
        </p>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.4rem',
            borderRadius: '9999px',
            background: '#FFF5D9',
            border: '2px solid #F5C249',
            color: '#8C5800',
            fontWeight: 800,
            fontSize: '1.15rem',
            marginBottom: '1.75rem',
          }}
        >
          <Star size={22} fill="#F5C249" color="#C4870A" />
          <span>+{earnedStars} Knowledge Stars Earned!</span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
          <button type="button" className="btn btn-soft" onClick={handleRetry}>
            <RotateCcw size={17} />
            <span>Play Quiz Again</span>
          </button>
          {onBackToLesson && (
            <button type="button" className="btn btn-secondary" onClick={onBackToLesson}>
              <span>Review Lesson</span>
            </button>
          )}
          {onExploreMore && (
            <button type="button" className="btn btn-primary" onClick={onExploreMore}>
              <Sparkles size={17} />
              <span>Explore More Topics</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  const progressPct = Math.round(((currentIndex + (hasAnswered ? 1 : 0)) / questions.length) * 100);

  return (
    <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.6rem',
        }}
      >
        <span className="pill-badge">{title}</span>
        <span style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Question {currentIndex + 1} of {questions.length}
        </span>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <h2
        className="font-display"
        style={{
          fontSize: ageTier === 'early-explorers' ? '1.42rem' : '1.25rem',
          lineHeight: 1.35,
        }}
      >
        {currentQ.question}
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {currentQ.options.map((option, idx) => {
          const isThisSelected = selectedIndex === idx;
          const isThisCorrect = idx === currentQ.correctIndex;

          let bg = 'var(--bg-surface)';
          let border = 'var(--border-color)';
          let textColor = 'var(--text-primary)';

          if (hasAnswered) {
            if (isThisCorrect) {
              bg = '#E6F9EE';
              border = '#4CAF7D';
              textColor = '#14532D';
            } else if (isThisSelected) {
              bg = '#FFF3E8';
              border = '#F59E42';
              textColor = '#7C370B';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={hasAnswered}
              onClick={() => handleSelectOption(idx)}
              style={{
                textAlign: 'left',
                padding: ageTier === 'early-explorers' ? '1.1rem 1.25rem' : '0.95rem 1.15rem',
                borderRadius: 'var(--radius-sm)',
                border: `2px solid ${border}`,
                background: bg,
                color: textColor,
                fontWeight: 700,
                fontSize: ageTier === 'early-explorers' ? '1.05rem' : '0.98rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                transition: 'all 0.16s ease',
              }}
            >
              <span>
                <strong style={{ marginRight: '0.6rem', opacity: 0.7 }}>
                  {String.fromCharCode(65 + idx)}.
                </strong>
                {option}
              </span>
              {hasAnswered && isThisCorrect && <CheckCircle2 size={20} color="#2B8A57" />}
            </button>
          );
        })}
      </div>

      {/* Zero-Shaming Instant Friendly Feedback */}
      {hasAnswered && (
        <div
          className="animate-pop-in"
          style={{
            borderRadius: 'var(--radius-sm)',
            padding: '1rem 1.15rem',
            background: isCorrect ? '#E6F9EE' : '#FFF7E6',
            border: `1.5px solid ${isCorrect ? '#8ED9B0' : '#F6D38A'}`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontWeight: 800,
              marginBottom: '0.3rem',
              color: isCorrect ? '#166534' : '#8A5200',
            }}
          >
            {isCorrect ? <Sparkles size={18} /> : <Heart size={18} />}
            <span>
              {isCorrect
                ? 'Woohoo! Spot on!'
                : 'Great curiosity! Here is the fun clue to remember:'}
            </span>
          </div>
          <p style={{ fontSize: '0.94rem', color: 'var(--text-primary)' }}>{currentQ.explanation}</p>

          <div style={{ marginTop: '0.95rem', display: 'flex', justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-primary" onClick={handleNext}>
              <span>{currentIndex + 1 < questions.length ? 'Next Question' : 'See My Stars'}</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuizEngine;
