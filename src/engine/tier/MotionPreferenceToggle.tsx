'use client';

import { useExperienceTier } from './ExperienceTierContext';

export function MotionPreferenceToggle() {
  const { tier, canToggle, toggleUserReducedMotion } = useExperienceTier();
  if (!canToggle) return null;
  const isReduced = tier === 'off';

  return (
    <button
      type="button"
      onClick={toggleUserReducedMotion}
      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-current/30 bg-black/30 px-4 text-sm font-bold text-[#F3E8D4] transition-colors hover:bg-white/10"
    >
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
        <path d={isReduced ? 'M3 1l10 6-10 6Z' : 'M2 2h3v10H2zM9 2h3v10H9z'} />
      </svg>
      {isReduced ? 'Play animations' : 'Reduce motion'}
    </button>
  );
}

