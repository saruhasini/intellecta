import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { getLessonById } from '../data/lessons';
import { getQuizForTopic } from '../data/quizzes';
import { useUser } from '../context/UserContext';
import { QuizEngine } from '../components/learning/QuizEngine';

export function QuizPage({ topicId, onNavigate }) {
  const { ageTier, recordQuizResult } = useUser();
  const lesson = getLessonById(topicId);
  const questions = getQuizForTopic(topicId, ageTier);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [topicId]);

  if (!lesson) {
    return (
      <div className="container">
        <div className="surface-card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h1 className="font-display">Quiz Not Found</h1>
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: '1rem' }}
            onClick={() => onNavigate('/explore')}
          >
            Back to Explore
          </button>
        </div>
      </div>
    );
  }

  const lessonTitle = (lesson.tiers[ageTier] || lesson.tiers['junior-discoverers']).title;

  return (
    <div className="container" style={{ maxWidth: '780px' }}>
      <div style={{ marginBottom: '1.1rem' }}>
        <button
          type="button"
          className="btn btn-soft"
          onClick={() => onNavigate(`/topic/${lesson.id}`)}
        >
          <ArrowLeft size={16} />
          <span>Back to Lesson</span>
        </button>
      </div>

      <QuizEngine
        key={`${topicId}-${ageTier}`}
        questions={questions}
        title={`${lesson.emoji} ${lessonTitle} Quiz`}
        onFinish={(score, total) => recordQuizResult(lesson.id, score, total)}
        onBackToLesson={() => onNavigate(`/topic/${lesson.id}`)}
        onExploreMore={() => onNavigate('/explore')}
      />
    </div>
  );
}

export default QuizPage;
