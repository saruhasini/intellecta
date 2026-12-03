import React from 'react';
import { ShieldCheck, Sparkles, Heart, Layers, Volume2 } from 'lucide-react';
import { IntellectaLogo } from '../components/common/Logo';

export function AboutUsPage({ onNavigate }) {
  return (
    <div className="container" style={{ maxWidth: '940px', display: 'flex', flexDirection: 'column', gap: '1.6rem' }}>
      <div className="surface-card" style={{ background: 'var(--bg-hero)', padding: '2rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <IntellectaLogo size={52} />
        </div>
        <h1 className="font-display" style={{ fontSize: '2rem', marginBottom: '0.6rem' }}>
          About INTELLECTA
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '720px' }}>
          <strong>INTELLECTA</strong> (<em>“Discover More. Learn Every Day.”</em>) is a privacy-first,
          age-adaptive knowledge companion built for curious learners aged 1 to 20. From cozy
          read-aloud stories for toddlers to analytical briefings for young scholars, every screen
          adapts in tone, depth, and visual comfort.
        </p>
      </div>

      <div className="grid-2">
        <div className="surface-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, marginBottom: '0.5rem', color: '#145C4A' }}>
            <ShieldCheck size={20} color="#2EA689" />
            <span>Child-Safe &amp; Privacy-First (COPPA Aligned)</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
            We collect zero email addresses, zero passwords, zero tracking cookies, and zero
            third-party ads. Your nickname, age, companion avatar, stars, and progress live strictly
            inside your own browser’s LocalStorage.
          </p>
        </div>

        <div className="surface-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, marginBottom: '0.5rem', color: '#4B39B2' }}>
            <Layers size={20} color="#6B5BE2" />
            <span>4 Dynamic Age-Adaptive Tiers</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
            As you grow—or whenever you adjust your age in Profile Settings—INTELLECTA automatically
            shifts its colors, typography, touch targets, lesson depth, and quiz complexity across
            Early Explorers (1–5), Junior Discoverers (6–10), Knowledge Seekers (11–15), and Young
            Scholars (16–20).
          </p>
        </div>

        <div className="surface-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, marginBottom: '0.5rem', color: '#9B3D17' }}>
            <Heart size={20} color="#E07A5F" />
            <span>Encouraging, Zero-Shaming Feedback</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
            Mistakes are stepping stones! Every quiz question gives warm, respectful explanations so
            young learners feel safe experimenting and older learners strengthen reasoning.
          </p>
        </div>

        <div className="surface-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, marginBottom: '0.5rem', color: '#2D6BA3' }}>
            <Volume2 size={20} color="#4C9BE8" />
            <span>Built-In Read-to-Me &amp; Gentle Audio</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
            Powered by the browser Web Speech API and soft Web Audio chimes, INTELLECTA supports
            early pre-readers, auditory learners, and accessibility without bulky external files.
          </p>
        </div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <button type="button" className="btn btn-primary btn-lg" onClick={() => onNavigate('/explore')}>
          <Sparkles size={18} />
          <span>Explore All 10 Knowledge Categories</span>
        </button>
      </div>
    </div>
  );
}

export default AboutUsPage;
