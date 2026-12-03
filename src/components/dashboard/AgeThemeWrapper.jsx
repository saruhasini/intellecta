import React, { useEffect } from 'react';
import { useUser } from '../../context/UserContext';

/**
 * Binds `data-age-tier` to both the root wrapper and <html> so typography,
 * pastel palettes, touch targets, and UI density adapt seamlessly across ages 1-20.
 */
export function AgeThemeWrapper({ children }) {
  const { ageTier } = useUser();

  useEffect(() => {
    document.documentElement.setAttribute('data-age-tier', ageTier);
  }, [ageTier]);

  return (
    <div className="age-theme-root" data-age-tier={ageTier}>
      {children}
    </div>
  );
}

export default AgeThemeWrapper;
