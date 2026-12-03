import React, { useState } from 'react';
import { Bell, BellRing, Flame, Sparkles, CheckCircle2 } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { getDailyChallengeQuestions } from '../data/quizzes';
import { DailyChallenge } from '../components/dashboard/DailyChallenge';
import { QuizEngine } from '../components/learning/QuizEngine';
import { playSoftClick } from '../utils/audioSynth';

export function DailyChallengePage({ onNavigate }) {
  const {
    ageTier,
    ageTierMeta,
    todayCompletedDaily,
    completeDailyChallenge,
    remindersEnabled,
    setRemindersEnabled,
    soundEnabled,
  } = useUser();

  const [notificationStatus, setNotificationStatus] = useState(
    typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'unsupported'
  );
  const [statusMessage, setStatusMessage] = useState('');

  const dailyQuestions = getDailyChallengeQuestions(ageTier);

  const handleToggleReminders = async () => {
    playSoftClick(soundEnabled);
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setStatusMessage('Browser notifications are not supported in this browser.');
      return;
    }

    if (remindersEnabled) {
      setRemindersEnabled(false);
      setStatusMessage('Daily study reminders paused.');
      return;
    }

    try {
      const permission = await Notification.requestPermission();
      setNotificationStatus(permission);
      if (permission === 'granted') {
        setRemindersEnabled(true);
        setStatusMessage('Reminders enabled! We will cheer you on to keep your streak alive.');
        new Notification('INTELLECTA Daily Reminder Ready!', {
          body: 'Discover More. Learn Every Day — your daily challenge awaits!',
        });
      } else {
        setRemindersEnabled(false);
        setStatusMessage('Notification permission was not granted. You can enable it anytime in browser settings.');
      }
    } catch {
      setStatusMessage('Could not update notification preferences right now.');
    }
  };

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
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
          <span className="pill-badge" style={{ marginBottom: '0.5rem' }}>
            <Flame size={14} /> Daily Knowledge Hub • {ageTierMeta.label}
          </span>
          <h1 className="font-display" style={{ fontSize: '1.9rem' }}>
            Daily Fact, Topic &amp; GK Challenge
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Build a joyful daily habit in just 5 minutes—adapted automatically to your age.
          </p>
        </div>

        {/* Optional User-Triggered Browser Reminders */}
        <div className="surface-card" style={{ padding: '0.85rem 1.1rem', maxWidth: '380px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {remindersEnabled ? <BellRing size={19} color="#2EA689" /> : <Bell size={19} color="var(--text-muted)" />}
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>Study Reminders</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  Optional browser alerts ({notificationStatus})
                </div>
              </div>
            </div>
            <button
              type="button"
              className={`btn ${remindersEnabled ? 'btn-secondary' : 'btn-soft'}`}
              style={{ minHeight: '38px', padding: '0.35rem 0.85rem', fontSize: '0.82rem' }}
              onClick={handleToggleReminders}
            >
              {remindersEnabled ? 'Enabled' : 'Enable'}
            </button>
          </div>
          {statusMessage && (
            <p style={{ marginTop: '0.45rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              {statusMessage}
            </p>
          )}
        </div>
      </div>

      {/* Topic of the Day + Daily Interesting Fact */}
      <DailyChallenge
        onOpenTopic={(topicId) => onNavigate(`/topic/${topicId}`)}
        onOpenDailyQuiz={() => {
          const el = document.getElementById('daily-gk-quiz-box');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Daily GK Challenge Interactive Quiz */}
      <section id="daily-gk-quiz-box" style={{ maxWidth: '820px', width: '100%', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h2 className="font-display" style={{ fontSize: '1.45rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={20} color="var(--accent-primary)" />
            <span>Today’s Daily GK Challenge</span>
          </h2>
          {todayCompletedDaily && (
            <span className="pill-badge" style={{ background: '#E6F9EE', color: '#1A6B3F' }}>
              <CheckCircle2 size={15} /> Completed Today! (Play again anytime)
            </span>
          )}
        </div>

        <QuizEngine
          key={`daily-${ageTier}`}
          questions={dailyQuestions}
          title={`Daily GK • ${ageTierMeta.label}`}
          onFinish={(score, total) => completeDailyChallenge(score, total)}
          onExploreMore={() => onNavigate('/explore')}
        />
      </section>
    </div>
  );
}

export default DailyChallengePage;
