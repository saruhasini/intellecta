import React from 'react';
import { getAvatarById } from '../../data/avatars';

/**
 * Renders one of the 10 custom SVG character illustrations with subtle CSS idle animations
 * (floating, twinkling sparkles, blinking eyes) and an optional speech bubble.
 */
export function AnimatedAvatar({
  avatarId = 'nova',
  size = 84,
  speechBubble = '',
  animate = true,
  className = '',
}) {
  const avatar = getAvatarById(avatarId);

  const renderAccessory = () => {
    switch (avatar.id) {
      case 'nova': // Curious explorer: star hair clip & explorer collar
        return (
          <>
            <path d="M56 26L58 30L62 30.5L59 33L59.8 37L56 35L52.2 37L53 33L50 30.5L54 30L56 26Z" fill="#F5C249" />
            <circle cx="40" cy="68" r="4" fill="#FFF" opacity="0.85" />
            <path d="M40 65.5V70.5M37.5 68H42.5" stroke={avatar.accent} strokeWidth="1.5" strokeLinecap="round" />
          </>
        );
      case 'leo': // Brave learner: sporty headband
        return (
          <>
            <path d="M23 34C28 30 52 30 57 34" stroke="#FFF" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M23 34C28 30 52 30 57 34" stroke="#F5C249" strokeWidth="2" strokeLinecap="round" />
          </>
        );
      case 'luna': // Science lover: round glasses & atom pin
        return (
          <>
            <circle cx="33" cy="43" r="5.6" stroke="#243B55" strokeWidth="1.8" fill="rgba(255,255,255,0.28)" />
            <circle cx="47" cy="43" r="5.6" stroke="#243B55" strokeWidth="1.8" fill="rgba(255,255,255,0.28)" />
            <line x1="38.6" y1="43" x2="41.4" y2="43" stroke="#243B55" strokeWidth="1.8" />
          </>
        );
      case 'milo': // Fun fact finder: explorer cap visor
        return (
          <path d="M21 31C26 23 54 23 59 31L63 33H21Z" fill="#4C9BE8" />
        );
      case 'zara': // Creative thinker: artist beret
        return (
          <>
            <ellipse cx="42" cy="23" rx="17" ry="6.5" transform="rotate(-10 42 23)" fill="#EC5CA4" />
            <path d="M40 16.5L41 13.5" stroke="#2E1F36" strokeWidth="2" strokeLinecap="round" />
          </>
        );
      case 'alex': // Knowledge champion: gold medal ribbon
        return (
          <>
            <path d="M32 60L40 70L48 60" stroke="#F5C249" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="40" cy="70" r="4.5" fill="#F5C249" stroke="#FFF" strokeWidth="1.2" />
          </>
        );
      case 'coco': // Nature explorer: little leaf sprout
        return (
          <>
            <path d="M40 22C40 16 45 13 49 14C48 19 44 22 40 22Z" fill="#4CAF7D" />
            <path d="M40 22C38 17 34 15 31 16C33 20 36 22 40 22Z" fill="#7ADBC2" />
          </>
        );
      case 'orion': // Space explorer: cosmic visor stars & antenna
        return (
          <>
            <circle cx="40" cy="14" r="2.6" fill="#F5C249" />
            <line x1="40" y1="16.5" x2="40" y2="23" stroke="#5B68E6" strokeWidth="2" />
            <rect x="24" y="37" width="32" height="12" rx="6" fill="#A5D8FF" opacity="0.28" stroke="#5B68E6" strokeWidth="1.4" />
          </>
        );
      case 'mia': // History explorer: warm explorer scarf
        return (
          <path d="M26 59C32 64 48 64 54 59L51 67C44 70 36 70 29 67Z" fill="#F5C249" />
        );
      case 'neo': // Tech explorer: sleek pastel headset
        return (
          <>
            <path d="M21 43V37C21 26 59 26 59 37V43" stroke="#2C9A94" strokeWidth="3" fill="none" />
            <rect x="17" y="38" width="5.5" height="10" rx="2.7" fill="#5CC9AD" />
            <rect x="57.5" y="38" width="5.5" height="10" rx="2.7" fill="#5CC9AD" />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        position: 'relative',
      }}
    >
      {speechBubble && (
        <div
          className="animate-pop-in"
          style={{
            background: '#FFFFFF',
            border: `2px solid ${avatar.accent}`,
            borderRadius: '18px',
            padding: '0.55rem 0.9rem',
            fontSize: '0.88rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            boxShadow: 'var(--shadow-sm)',
            maxWidth: '250px',
            textAlign: 'center',
          }}
        >
          {speechBubble}
        </div>
      )}

      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={animate ? 'avatar-float' : ''}
        role="img"
        aria-label={`${avatar.name} — ${avatar.role}`}
      >
        {/* Soft pastel aura circle */}
        <circle cx="40" cy="40" r="37" fill={avatar.bgSoft} stroke={avatar.accent} strokeWidth="2.2" />

        {/* Twinkling ambient stars */}
        <g className={animate ? 'avatar-twinkle' : ''}>
          <circle cx="15" cy="20" r="2.2" fill="#F5C249" />
          <path d="M64 16L65.2 19L68 20L65.2 21L64 24L62.8 21L60 20L62.8 19Z" fill={avatar.accent} />
        </g>

        {/* Shoulders / outfit */}
        <path
          d="M22 69C23 59 30 55 40 55C50 55 57 59 58 69C53 73.5 46.8 76 40 76C33.2 76 27 73.5 22 69Z"
          fill={avatar.outfit}
        />

        {/* Hair back */}
        <circle cx="40" cy="39" r="19" fill={avatar.hair} />

        {/* Face */}
        <circle cx="40" cy="42" r="16.5" fill={avatar.skin} />

        {/* Hair fringe */}
        <path
          d="M23.5 38C25 28 33 24 41 24C50 24 56 29 56.5 37C52 33 46 31.5 40 33C34 31 28 33 23.5 38Z"
          fill={avatar.hair}
        />

        {/* Rosy cheeks */}
        <circle cx="29.5" cy="46.5" r="2.6" fill="#FF9EB5" opacity="0.55" />
        <circle cx="50.5" cy="46.5" r="2.6" fill="#FF9EB5" opacity="0.55" />

        {/* Blinking cheerful eyes */}
        <g className={animate ? 'avatar-blink' : ''}>
          <circle cx="33.5" cy="43" r="2.5" fill="#1E2433" />
          <circle cx="46.5" cy="43" r="2.5" fill="#1E2433" />
          <circle cx="34.3" cy="42.2" r="0.9" fill="#FFFFFF" />
          <circle cx="47.3" cy="42.2" r="0.9" fill="#FFFFFF" />
        </g>

        {/* Warm friendly smile */}
        <path
          d="M34.5 49.5C36.2 52.2 43.8 52.2 45.5 49.5"
          stroke="#1E2433"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Unique character accessory */}
        {renderAccessory()}
      </svg>
    </div>
  );
}

export default AnimatedAvatar;
