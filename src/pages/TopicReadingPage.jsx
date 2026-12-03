import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { getLessonById } from '../data/lessons';
import { TopicReader } from '../components/learning/TopicReader';
import { useUser } from '../context/UserContext';
import { playPageChime } from '../utils/audioSynth';

export function TopicReadingPage({ topicId, onNavigate }) {
  const { soundEnabled } = useUser();
  const lesson = getLessonById(topicId);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    playPageChime(soundEnabled);
  }, [topicId]);

  if (!lesson) {
    return (
      <div className="container">
        <div className="surface-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <h1 className="font-display" style={{ marginBottom: '0.6rem' }}>
            Lesson Not Found
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            Let’s jump back to explore all 10 knowledge categories!
          </p>
          <button type="button" className="btn btn-primary" onClick={() => onNavigate('/explore')}>
            Explore Categories
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ maxWidth: '900px' }}>
      <div style={{ marginBottom: '1.1rem' }}>
        <button
          type="button"
          className="btn btn-soft"
          onClick={() => onNavigate(`/explore/${lesson.categoryId}`)}
        >
          <ArrowLeft size={16} />
          <span>Back to Category</span>
        </button>
      </div>

      <TopicReader
        lesson={lesson}
        onStartQuiz={() => onNavigate(`/quiz/${lesson.id}`)}
      />
    </div>
  );
}

export default TopicReadingPage;
