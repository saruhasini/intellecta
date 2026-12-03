import React from 'react';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

export function WhatDidYouLearn({ summaryPoints, isCompleted, onMarkRead, onTakeQuiz }) {
  return (
    <section
      className="surface-card"
      style={{
        background: 'linear-gradient(135deg, #EDE8FF 0%, #E0F9F2 100%)',
        border: '2px solid #C8BCF8',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.85rem' }}>
        <Sparkles size={20} color="#6551DE" />
        <h2 className="font-display" style={{ fontSize: '1.3rem', color: '#2F2172' }}>
          What Did You Learn?
        </h2>
      </div>

      <ul
        style={{
          margin: '0 0 1.25rem 0',
          paddingLeft: '1.2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
        }}
      >
        {summaryPoints.map((item, idx) => (
          <li key={idx} style={{ fontWeight: 700, color: '#243047' }}>
            {item}
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
        <button type="button" className="btn btn-primary btn-lg" onClick={onTakeQuiz}>
          <span>Take Topic Quiz</span>
          <ArrowRight size={18} />
        </button>

        {!isCompleted ? (
          <button type="button" className="btn btn-secondary" onClick={onMarkRead}>
            <CheckCircle2 size={18} />
            <span>Mark Lesson Read (+10 ⭐)</span>
          </button>
        ) : (
          <span
            className="pill-badge"
            style={{ background: '#FFFFFF', color: '#1A6B3F', padding: '0.55rem 0.95rem' }}
          >
            <CheckCircle2 size={16} />
            Lesson Completed!
          </span>
        )}
      </div>
    </section>
  );
}

export default WhatDidYouLearn;
