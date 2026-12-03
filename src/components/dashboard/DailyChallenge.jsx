import React from 'react';
import { Sparkles, Calendar, ArrowRight, CheckCircle2, Lightbulb } from 'lucide-react';
import { getFactOfTheDay } from '../../data/dailyFacts';
import { LESSONS } from '../../data/lessons';
import { getCategoryById } from '../../data/categories';
import { useUser } from '../../context/UserContext';
import { ReadAloudButton } from '../common/ReadAloudButton';

export function DailyChallenge({ onOpenTopic, onOpenDailyQuiz }) {
  const { ageTier, todayCompletedDaily } = useUser();
  const dailyFact = getFactOfTheDay(ageTier);

  // Pick a deterministic Topic of the Day from the 20 lessons
  const topicIndex = new Date().getDate() % LESSONS.length;
  const topicOfDay = LESSONS[topicIndex];
  const topicContent = topicOfDay.tiers[ageTier] || topicOfDay.tiers['junior-discoverers'];
  const topicCategory = getCategoryById(topicOfDay.categoryId);

  return (
    <div className="grid-2">
      {/* Daily Interesting Fact */}
      <div
        className="surface-card"
        style={{
          background: 'linear-gradient(135deg, #FFF7DE 0%, #FFFFFF 100%)',
          borderColor: '#F5DF9A',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.7rem' }}>
            <span className="pill-badge" style={{ background: '#FFE9A3', color: '#7D5100' }}>
              <Lightbulb size={14} /> Daily Interesting Fact
            </span>
            <span style={{ fontSize: '1.65rem' }} aria-hidden="true">
              {dailyFact.emoji}
            </span>
          </div>
          <h3 className="font-display" style={{ fontSize: '1.2rem', marginBottom: '0.45rem' }}>
            {dailyFact.title}
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>{dailyFact.fact}</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#8F6510' }}>
            Category: {dailyFact.category}
          </span>
          <ReadAloudButton text={`${dailyFact.title}. ${dailyFact.fact}`} label="Listen" />
        </div>
      </div>

      {/* Topic of the Day + Daily GK Challenge CTA */}
      <div
        className="surface-card"
        style={{
          background: 'linear-gradient(135deg, #EDE8FF 0%, #E0F9F2 100%)',
          borderColor: '#CBBFF8',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.7rem' }}>
            <span className="pill-badge" style={{ background: '#FFFFFF', color: '#5844D1' }}>
              <Calendar size={14} /> Topic of the Day
            </span>
            <span style={{ fontSize: '1.65rem' }} aria-hidden="true">
              {topicOfDay.emoji}
            </span>
          </div>
          <h3 className="font-display" style={{ fontSize: '1.2rem', marginBottom: '0.35rem' }}>
            {topicContent.title}
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            {topicCategory.title} • {topicContent.subtitle}
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <button
            type="button"
            className="btn btn-soft"
            onClick={() => onOpenTopic(topicOfDay.id)}
            style={{ background: '#FFFFFF' }}
          >
            <span>Read Topic</span>
            <ArrowRight size={16} />
          </button>

          <button
            type="button"
            className={`btn ${todayCompletedDaily ? 'btn-secondary' : 'btn-primary'}`}
            onClick={onOpenDailyQuiz}
          >
            {todayCompletedDaily ? <CheckCircle2 size={17} /> : <Sparkles size={17} />}
            <span>{todayCompletedDaily ? 'Daily GK Done!' : 'Play Daily GK Challenge'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default DailyChallenge;
