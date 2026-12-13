'use client';

import { useExperienceTier } from './ExperienceTierContext';

export function MotionPreferenceToggle() {
  const { tier, prefersReducedMotion, userOverride, toggleUserReducedMotion } = useExperienceTier();
  const isReduced = tier === 'off';

  return (
    <button
      type="button"
      aria-pressed={isReduced}
      disabled={prefersReducedMotion}
      onClick={toggleUserReducedMotion}
      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-xs font-bold uppercase tracking-[0.1em] transition-colors disabled:opacity-65"
      style={{
        fontFamily: 'var(--font-mono-family)',
        borderColor: 'var(--color-border-stage)',
        color: 'var(--color-ink-on-stage)',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
      }}
      title={
        prefersReducedMotion
          ? 'Reduced motion is active from your operating system preference'
          : 'Toggle cinematic motion'
      }
    >
      <span
        aria-hidden="true"
        className="inline-block h-2 w-2 rounded-full"
        style={{
          backgroundColor: isReduced ? 'var(--color-ink-muted-stage)' : 'var(--color-brand-secondary)',
        }}
      />
      <span>
        {prefersReducedMotion
          ? 'Motion: OS Reduced'
          : userOverride === 'reduced'
            ? 'Motion: Reduced'
            : `Motion: ${tier === 'full' ? 'Full' : 'Optimized'}`}
      </span>
    </button>
  );
}

