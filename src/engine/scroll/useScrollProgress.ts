'use client';

import { useEffect, useState, type RefObject } from 'react';
import { useExperienceTier } from '../tier/ExperienceTierContext';

/** Pinned scenes run while sticky. Passing elements animate from entry to exit via CSS. */
export function useScrollProgress(
  trackRef: RefObject<HTMLElement | null>,
  mode: 'pinned' | 'view' = 'pinned',
) {
  const { tier } = useExperienceTier();
  const [progress, setProgress] = useState(0);
  const enabled = tier !== 'off';

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    if (!enabled) {
      setProgress(0);
      return;
    }

    let rafId = 0;
    let lastProgress = -1;
    const panel = mode === 'pinned' ? el.firstElementChild : null;

    const measure = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const viewport = window.innerHeight;
      // With mobile browser controls hidden, 100svh can be shorter than innerHeight.
      const distance = panel ? rect.height - panel.getBoundingClientRect().height : rect.height + viewport;
      const offset = panel ? -rect.top : viewport - rect.top;
      const next = Math.max(0, Math.min(1, offset / Math.max(1, distance)));
      if (next === lastProgress) return;
      lastProgress = next;
      if (mode === 'view') {
        el.style.setProperty('--p', next.toFixed(5));
      } else {
        setProgress(next);
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('pageshow', schedule);
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pageshow', schedule);
      if (mode === 'view') el.style.removeProperty('--p');
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [enabled, mode, trackRef]);

  return { progress, enabled, tier };
}


