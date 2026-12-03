import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { BADGES } from '../data/dailyFacts';
import { LESSONS } from '../data/lessons';
import { playBadgeFanfare } from '../utils/audioSynth';

const STORAGE_KEY = 'intellecta_user_profile_v1';

export function getAgeTier(age) {
  const num = Number(age) || 8;
  if (num <= 5) return 'early-explorers';
  if (num <= 10) return 'junior-discoverers';
  if (num <= 15) return 'knowledge-seekers';
  return 'young-scholars';
}

export function getAgeTierMeta(tier) {
  switch (tier) {
    case 'early-explorers':
      return {
        id: 'early-explorers',
        label: 'Early Explorers',
        range: 'Ages 1–5',
        badge: '🧸',
        description: 'Big joyful cards, gentle stories & Read-to-Me audio',
      };
    case 'junior-discoverers':
      return {
        id: 'junior-discoverers',
        label: 'Junior Discoverers',
        range: 'Ages 6–10',
        badge: '🎈',
        description: 'Playful character hints, fun facts & encouraging quizzes',
      };
    case 'knowledge-seekers':
      return {
        id: 'knowledge-seekers',
        label: 'Knowledge Seekers',
        range: 'Ages 11–15',
        badge: '🔭',
        description: 'How & Why deep dives, brain teasers & medium quizzes',
      };
    case 'young-scholars':
    default:
      return {
        id: 'young-scholars',
        label: 'Young Scholars',
        range: 'Ages 16–20',
        badge: '🎓',
        description: 'Analytical briefs, verified current affairs & challenging GK',
      };
  }
}

function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayDateString() {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const DEFAULT_STATE = {
  profile: null, // { name, age, gender, avatarId, createdAt }
  stars: 0,
  streak: 1,
  lastActiveDate: getTodayDateString(),
  activeDaysHistory: [],
  completedTopics: [], // array of topic IDs
  quizScores: {}, // { [topicId]: { bestScore, total, attempts } }
  perfectQuizCount: 0,
  dailyChallengeDates: [], // array of YYYY-MM-DD completed
  unlockedBadges: [], // array of badge IDs
  soundEnabled: true,
  remindersEnabled: false,
};

function loadInitialState() {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    const merged = { ...DEFAULT_STATE, ...parsed };

    // Update streak accurately if returning on a new day
    if (merged.profile) {
      const today = getTodayDateString();
      const yesterday = getYesterdayDateString();
      if (merged.lastActiveDate !== today) {
        if (merged.lastActiveDate === yesterday) {
          merged.streak = (merged.streak || 0) + 1;
        } else if (merged.lastActiveDate) {
          merged.streak = 1;
        }
        merged.lastActiveDate = today;
      }
      if (!merged.activeDaysHistory.includes(today)) {
        merged.activeDaysHistory = [...merged.activeDaysHistory.slice(-13), today];
      }
    }
    return merged;
  } catch {
    return DEFAULT_STATE;
  }
}

function evaluateUnlockedBadges(state) {
  const earned = new Set(state.unlockedBadges || []);
  const completedCount = state.completedTopics.length;
  const exploredCategories = new Set(
    state.completedTopics
      .map((id) => LESSONS.find((l) => l.id === id)?.categoryId)
      .filter(Boolean)
  );

  if (completedCount >= 1) earned.add('first-step');
  if (state.stars >= 50) earned.add('star-collector');
  if (state.perfectQuizCount >= 1) earned.add('quiz-whiz');
  if (state.streak >= 3) earned.add('streak-master');
  if (exploredCategories.size >= 5) earned.add('category-explorer');
  if ((state.dailyChallengeDates || []).length >= 1) earned.add('daily-champion');
  if (exploredCategories.size >= 10) earned.add('polymath');
  if (state.stars >= 150 && completedCount >= 6) earned.add('galaxy-scholar');

  return Array.from(earned);
}

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState([]);

  // Persist every change to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  // Sync newly unlocked badges queue
  const applyBadgeCheck = useCallback((nextState) => {
    const prevSet = new Set(nextState.unlockedBadges || []);
    const updatedBadges = evaluateUnlockedBadges(nextState);
    const freshIds = updatedBadges.filter((id) => !prevSet.has(id));
    if (freshIds.length > 0) {
      const freshObjects = freshIds
        .map((id) => BADGES.find((b) => b.id === id))
        .filter(Boolean);
      setNewlyUnlockedBadges((curr) => [...curr, ...freshObjects]);
      playBadgeFanfare(nextState.soundEnabled);
    }
    return { ...nextState, unlockedBadges: updatedBadges };
  }, []);

  const createProfile = useCallback(
    ({ name, age, gender, avatarId }) => {
      const today = getTodayDateString();
      setState((prev) => {
        const next = {
          ...prev,
          profile: {
            name: name.trim() || 'Explorer',
            age: Number(age) || 8,
            gender: gender || 'Prefer not to say',
            avatarId: avatarId || 'nova',
            createdAt: new Date().toISOString(),
          },
          stars: prev.stars || 10, // Welcome bonus 10 stars!
          streak: prev.streak || 1,
          lastActiveDate: today,
          activeDaysHistory: prev.activeDaysHistory.includes(today)
            ? prev.activeDaysHistory
            : [...prev.activeDaysHistory, today],
        };
        return applyBadgeCheck(next);
      });
    },
    [applyBadgeCheck]
  );

  const updateProfile = useCallback((updates) => {
    setState((prev) => {
      if (!prev.profile) return prev;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          ...updates,
          age: updates.age !== undefined ? Number(updates.age) : prev.profile.age,
        },
      };
    });
  }, []);

  const markTopicCompleted = useCallback(
    (topicId, bonusStars = 10) => {
      setState((prev) => {
        const alreadyDone = prev.completedTopics.includes(topicId);
        const next = {
          ...prev,
          completedTopics: alreadyDone
            ? prev.completedTopics
            : [...prev.completedTopics, topicId],
          stars: alreadyDone ? prev.stars : prev.stars + bonusStars,
        };
        return applyBadgeCheck(next);
      });
    },
    [applyBadgeCheck]
  );

  const recordQuizResult = useCallback(
    (topicId, score, totalQuestions) => {
      const isPerfect = totalQuestions > 0 && score === totalQuestions;
      const earnedStars = score * 5 + (isPerfect ? 10 : 5);
      setState((prev) => {
        const prevScoreObj = prev.quizScores[topicId];
        const bestScore = Math.max(prevScoreObj?.bestScore || 0, score);
        const alreadyDone = prev.completedTopics.includes(topicId);

        const next = {
          ...prev,
          stars: prev.stars + earnedStars,
          completedTopics: alreadyDone
            ? prev.completedTopics
            : [...prev.completedTopics, topicId],
          perfectQuizCount: isPerfect ? prev.perfectQuizCount + 1 : prev.perfectQuizCount,
          quizScores: {
            ...prev.quizScores,
            [topicId]: {
              bestScore,
              total: totalQuestions,
              attempts: (prevScoreObj?.attempts || 0) + 1,
            },
          },
        };
        return applyBadgeCheck(next);
      });
      return earnedStars;
    },
    [applyBadgeCheck]
  );

  const completeDailyChallenge = useCallback(
    (score, totalQuestions) => {
      const today = getTodayDateString();
      const isPerfect = totalQuestions > 0 && score === totalQuestions;
      const earnedStars = score * 6 + 15;
      setState((prev) => {
        const alreadyToday = prev.dailyChallengeDates.includes(today);
        const next = {
          ...prev,
          stars: alreadyToday ? prev.stars + 5 : prev.stars + earnedStars,
          perfectQuizCount: isPerfect ? prev.perfectQuizCount + 1 : prev.perfectQuizCount,
          dailyChallengeDates: alreadyToday
            ? prev.dailyChallengeDates
            : [...prev.dailyChallengeDates, today],
        };
        return applyBadgeCheck(next);
      });
      return earnedStars;
    },
    [applyBadgeCheck]
  );

  const toggleSound = useCallback(() => {
    setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const setRemindersEnabled = useCallback((enabled) => {
    setState((prev) => ({ ...prev, remindersEnabled: Boolean(enabled) }));
  }, []);

  const dismissNewBadgeModal = useCallback(() => {
    setNewlyUnlockedBadges((curr) => curr.slice(1));
  }, []);

  const resetProgress = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setState(DEFAULT_STATE);
    setNewlyUnlockedBadges([]);
  }, []);

  const age = state.profile?.age || 8;
  const ageTier = getAgeTier(age);
  const ageTierMeta = getAgeTierMeta(ageTier);
  const todayCompletedDaily = state.dailyChallengeDates.includes(getTodayDateString());

  return (
    <UserContext.Provider
      value={{
        ...state,
        age,
        ageTier,
        ageTierMeta,
        todayCompletedDaily,
        newlyUnlockedBadges,
        createProfile,
        updateProfile,
        markTopicCompleted,
        recordQuizResult,
        completeDailyChallenge,
        toggleSound,
        setRemindersEnabled,
        dismissNewBadgeModal,
        resetProgress,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
}
