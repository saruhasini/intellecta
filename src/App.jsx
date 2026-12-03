import React, { useEffect, useState } from 'react';
import { UserProvider, useUser } from './context/UserContext';
import { AgeThemeWrapper } from './components/dashboard/AgeThemeWrapper';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { WelcomeModal } from './components/onboarding/WelcomeModal';
import { BadgesModal } from './components/dashboard/BadgesModal';
import { HomeDashboard } from './pages/HomeDashboard';
import { ExploreCategories } from './pages/ExploreCategories';
import { TopicReadingPage } from './pages/TopicReadingPage';
import { QuizPage } from './pages/QuizPage';
import { DailyChallengePage } from './pages/DailyChallengePage';
import { AchievementsPage } from './pages/AchievementsPage';
import { MyProgressPage } from './pages/MyProgressPage';
import { ProfileSettingsPage } from './pages/ProfileSettingsPage';
import { AboutUsPage } from './pages/AboutUsPage';

function getHashRoute() {
  if (typeof window === 'undefined') return '/';
  const raw = window.location.hash.replace(/^#/, '');
  return raw || '/';
}

function IntellectaRouter() {
  const { profile } = useUser();
  const [currentPath, setCurrentPath] = useState(getHashRoute);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPath(getHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (path) => {
    const clean = path.startsWith('/') ? path : `/${path}`;
    window.location.hash = clean;
    setCurrentPath(clean);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return <HomeDashboard onNavigate={navigate} />;
    }
    if (currentPath === '/explore') {
      return <ExploreCategories onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/explore/')) {
      const catId = currentPath.slice('/explore/'.length);
      return <ExploreCategories selectedCategoryId={catId} onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/topic/')) {
      const topicId = currentPath.slice('/topic/'.length);
      return <TopicReadingPage topicId={topicId} onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/quiz/')) {
      const topicId = currentPath.slice('/quiz/'.length);
      return <QuizPage topicId={topicId} onNavigate={navigate} />;
    }
    if (currentPath === '/daily-challenge') {
      return <DailyChallengePage onNavigate={navigate} />;
    }
    if (currentPath === '/achievements') {
      return <AchievementsPage onNavigate={navigate} />;
    }
    if (currentPath === '/progress') {
      return <MyProgressPage onNavigate={navigate} />;
    }
    if (currentPath === '/settings') {
      return <ProfileSettingsPage onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutUsPage onNavigate={navigate} />;
    }
    return <HomeDashboard onNavigate={navigate} />;
  };

  return (
    <AgeThemeWrapper>
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main className="main-content">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      {!profile && <WelcomeModal />}
      <BadgesModal onViewAll={() => navigate('/achievements')} />
    </AgeThemeWrapper>
  );
}

export default function App() {
  return (
    <UserProvider>
      <IntellectaRouter />
    </UserProvider>
  );
}
