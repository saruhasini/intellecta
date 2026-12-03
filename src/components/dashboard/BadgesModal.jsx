import React from 'react';
import { Award, Sparkles, X } from 'lucide-react';
import { useUser } from '../../context/UserContext';

/**
 * Celebratory popup whenever the learner unlocks a brand-new achievement badge.
 */
export function BadgesModal({ onViewAll }) {
  const { newlyUnlockedBadges, dismissNewBadgeModal } = useUser();

  if (!newlyUnlockedBadges || newlyUnlockedBadges.length === 0) {
    return null;
  }

  const badge = newlyUnlockedBadges[0];

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="New Badge Unlocked">
      <div
        className="modal-panel animate-pop-in"
        style={{
          maxWidth: '460px',
          textAlign: 'center',
          background: 'linear-gradient(160deg, #FFFDF8 0%, #F3EEFF 100%)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={dismissNewBadgeModal}
            aria-label="Close badge celebration"
            style={{
              background: 'var(--bg-surface-muted)',
              border: '1px solid var(--border-color)',
              borderRadius: '9999px',
              width: '34px',
              height: '34px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={16} />
          </button>
        </div>

        <div
          className="animate-celebrate"
          style={{
            width: '96px',
            height: '96px',
            borderRadius: '30px',
            margin: '0.25rem auto 1rem',
            background: badge.bgSoft,
            border: `3px solid ${badge.color}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3rem',
          }}
        >
          {badge.emoji}
        </div>

        <span className="pill-badge" style={{ marginBottom: '0.6rem' }}>
          <Sparkles size={14} /> New Achievement Unlocked!
        </span>

        <h2 className="font-display" style={{ fontSize: '1.65rem', marginBottom: '0.45rem' }}>
          {badge.title}
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.4rem' }}>
          {badge.description}
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-soft" onClick={dismissNewBadgeModal}>
            Keep Exploring
          </button>
          {onViewAll && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                dismissNewBadgeModal();
                onViewAll();
              }}
            >
              <Award size={17} />
              <span>View All Badges</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default BadgesModal;
