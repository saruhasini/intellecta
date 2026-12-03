import React from 'react';

/**
 * Custom INTELLECTA Brand Logo
 * Combines an open book, subtle glowing brain outline, and a rising star/lightbulb spark
 * in pastel lavender, mint green, and soft gold.
 */
export function IntellectaLogo({ size = 40, showWordmark = true, compact = false }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: compact ? '0.5rem' : '0.68rem' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="INTELLECTA Logo"
      >
        <defs>
          <linearGradient id="intellectaBg" x1="8" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EDE8FF" />
            <stop offset="55%" stopColor="#E0F9F2" />
            <stop offset="100%" stopColor="#FFF5D9" />
          </linearGradient>
          <linearGradient id="bookGrad" x1="14" y1="36" x2="50" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9F8FEF" />
            <stop offset="100%" stopColor="#5CC9AD" />
          </linearGradient>
        </defs>

        {/* Rounded pastel emblem backdrop */}
        <rect x="4" y="4" width="56" height="56" rx="18" fill="url(#intellectaBg)" stroke="#D9D0F8" strokeWidth="1.5" />

        {/* Subtle glowing brain outline nestled above the open book */}
        <path
          d="M23 33C19.8 33 17.5 30.6 17.5 27.6C17.5 25.7 18.5 24 20.1 23.1C19.8 20.6 21.7 18.2 24.4 18C25.9 15.8 29.1 15.1 31.6 16.4C32 16.6 32.1 16.6 32.5 16.4C34.9 15.1 38.1 15.8 39.6 18C42.3 18.2 44.2 20.6 43.9 23.1C45.5 24 46.5 25.7 46.5 27.6C46.5 30.6 44.2 33 41 33"
          stroke="#9F8FEF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.88"
        />
        <path
          d="M32 17V32M25 22.5C26.7 22.5 28 23.6 28 25M39 22.5C37.3 22.5 36 23.6 36 25"
          stroke="#5CC9AD"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* Rising star / lightbulb spark */}
        <g className="logo-spark">
          <path
            d="M32 7.5L33.9 12.2L38.8 12.6L35 15.8L36.2 20.6L32 18L27.8 20.6L29 15.8L25.2 12.6L30.1 12.2L32 7.5Z"
            fill="#F5C249"
            stroke="#E5A922"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <circle cx="20.5" cy="12" r="1.6" fill="#5CC9AD" />
          <circle cx="43.5" cy="12" r="1.6" fill="#9F8FEF" />
        </g>

        {/* Open Book */}
        <path
          d="M15 36.5C15 35.1 16.2 34 17.6 34C22.4 34 28 35.4 32 38.4C36 35.4 41.6 34 46.4 34C47.8 34 49 35.1 49 36.5V48.2C49 49.5 47.9 50.5 46.6 50.5C41.8 50.5 36.2 51.6 32 54C27.8 51.6 22.2 50.5 17.4 50.5C16.1 50.5 15 49.5 15 48.2V36.5Z"
          fill="#FFFFFF"
          stroke="url(#bookGrad)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M32 38.4V53.6" stroke="#7C69EF" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M20 41.2H27M20 45H26" stroke="#5CC9AD" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M37 41.2H44M38 45H44" stroke="#9F8FEF" strokeWidth="1.8" strokeLinecap="round" />
      </svg>

      {showWordmark && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
          <span
            className="font-display"
            style={{
              fontWeight: 800,
              fontSize: compact ? '1.15rem' : '1.35rem',
              letterSpacing: '0.03em',
              background: 'linear-gradient(100deg, #6551DE 0%, #2EA689 65%, #D99B26 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            INTELLECTA
          </span>
          {!compact && (
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)' }}>
              Discover More. Learn Every Day.
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default IntellectaLogo;
