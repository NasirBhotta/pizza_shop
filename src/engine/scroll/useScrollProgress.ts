'use client';

import { useEffect, useState, type RefObject } from 'react';
import { useExperienceTier } from '../tier/ExperienceTierContext';

/**
 * High-reliability 60-120fps scroll progress hook for pinned sticky cinema tracks.
 * Writes `--p` (0..1) directly onto the container DOM element every frame via rAF
 * AND exposes reactive progress for active beat indicators.
 * Zero async chunk delay, zero ScrollTrigger measurement race conditions,
 * and automatic static fallback when prefers-reduced-motion / 'off' tier is active.
 */
export function useScrollProgress(trackRef: RefObject<HTMLElement | null>) {
  const { tier } = useExperienceTier();
  const [progress, setProgress] = useState(0);
  const enabled = tier !== 'off';

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    if (!enabled) {
      el.style.setProperty('--p', '0');
      setProgress(0);
      return;
    }

    let rafId = 0;
    let lastProgress = -1;

    const measure = () => {
      rafId = 0;
      const node = trackRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      node.style.setProperty('--p', clamped.toFixed(4));

      // Only update when progress changes, while preserving frame-by-frame scroll motion.
      if (clamped !== lastProgress) {
        lastProgress = clamped;
        setProgress(clamped);
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [enabled, trackRef]);

  return { progress, enabled, tier };
}


