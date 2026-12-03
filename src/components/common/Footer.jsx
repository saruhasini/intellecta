import React from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { IntellectaLogo } from './Logo';

export function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          <div>
            <IntellectaLogo size={38} />
            <p style={{ marginTop: '0.6rem', fontSize: '0.88rem', color: 'var(--text-secondary)', maxWidth: '420px' }}>
              Age-adaptive curiosity companion built for learners aged 1–20. Every lesson, quiz, and
              encouragement grows right alongside you.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            <button type="button" className="btn btn-soft" onClick={() => onNavigate('/explore')}>
              Explore 10 Categories
            </button>
            <button type="button" className="btn btn-soft" onClick={() => onNavigate('/daily-challenge')}>
              Daily Knowledge Hub
            </button>
            <button type="button" className="btn btn-soft" onClick={() => onNavigate('/about')}>
              About & Privacy
            </button>
          </div>
        </div>

        <div
          style={{
            marginTop: '1.35rem',
            paddingTop: '1rem',
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <ShieldCheck size={16} color="#2EA689" />
            Privacy-First & Child-Safe: Stored 100% locally on your device. No emails, passwords, or ads.
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Sparkles size={15} color="#9F8FEF" />
            INTELLECTA • Discover More. Learn Every Day.
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
