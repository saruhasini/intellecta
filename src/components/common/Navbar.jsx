import React, { useState } from 'react';
import {
  Home,
  Compass,
  Flame,
  Award,
  BarChart3,
  Settings,
  Info,
  Star,
  Menu,
  X,
} from 'lucide-react';
import { IntellectaLogo } from './Logo';
import { SoundPlayer } from './SoundPlayer';
import { AnimatedAvatar } from './AnimatedAvatar';
import { useUser } from '../../context/UserContext';
import { playSoftClick } from '../../utils/audioSynth';

export function Navbar({ currentPath, onNavigate }) {
  const { profile, stars, streak, ageTierMeta, soundEnabled } = useUser();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/explore', label: 'Explore', icon: Compass },
    { path: '/daily-challenge', label: 'Daily Hub', icon: Flame },
    { path: '/achievements', label: 'Badges', icon: Award },
    { path: '/progress', label: 'Progress', icon: BarChart3 },
    { path: '/about', label: 'About', icon: Info },
  ];

  const handleNav = (path) => {
    playSoftClick(soundEnabled);
    onNavigate(path);
    setMobileOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          onClick={() => handleNav('/')}
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            textAlign: 'left',
          }}
        >
          <IntellectaLogo size={40} compact />
        </button>

        <nav className="nav-links" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="nav-actions">
          <div className="stat-chip stars" title="Total Knowledge Stars">
            <Star size={15} fill="#F5C249" color="#C4870A" />
            <span>{stars}</span>
          </div>

          <div className="stat-chip streak" title="Active Learning Streak">
            <Flame size={15} fill="#FF8A4C" color="#C94B14" />
            <span>
              {streak}d <span className="hide-mobile">streak</span>
            </span>
          </div>

          <SoundPlayer compact />

          {profile && (
            <button
              type="button"
              onClick={() => handleNav('/settings')}
              title={`${profile.name} (${ageTierMeta.label}) — Settings`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: 'var(--bg-surface-muted)',
                border: '1.5px solid var(--border-color)',
                borderRadius: '9999px',
                padding: '0.2rem 0.65rem 0.2rem 0.25rem',
              }}
            >
              <AnimatedAvatar avatarId={profile.avatarId} size={32} animate={false} />
              <span className="hide-mobile" style={{ fontWeight: 700, fontSize: '0.85rem' }}>
                {profile.name}
              </span>
              <Settings size={14} color="var(--text-muted)" />
            </button>
          )}

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' }}>
          {[...navItems, { path: '/settings', label: 'Settings', icon: Settings }].map((item) => {
            const Icon = item.icon;
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`nav-link ${isActive ? 'active' : ''}`}
                style={{ justifyContent: 'flex-start', border: '1px solid var(--border-color)' }}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
