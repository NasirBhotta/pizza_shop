'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ExperienceTier, MotionIntensity } from '@contracts';
import { resolveExperienceTier } from './resolve-tier';

interface ExperienceTierContextValue {
  readonly tier: ExperienceTier;
  readonly hydrated: boolean;
  readonly prefersReducedMotion: boolean;
  readonly userOverride: 'auto' | 'reduced';
  readonly toggleUserReducedMotion: () => void;
}

const STORAGE_KEY = 'cre-motion-override';

const ExperienceTierContext = createContext<ExperienceTierContextValue>({
  tier: 'off',
  hydrated: false,
  prefersReducedMotion: false,
  userOverride: 'auto',
  toggleUserReducedMotion: () => {},
});

interface NavigatorWithConnection extends Navigator {
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
}

export function ExperienceTierProvider({
  brandDefaultIntensity,
  children,
}: {
  readonly brandDefaultIntensity: MotionIntensity;
  readonly children: ReactNode;
}) {
  const [hydrated, setHydrated] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [userOverride, setUserOverride] = useState<'auto' | 'reduced'>('auto');
  const [tier, setTier] = useState<ExperienceTier>('off');

  const computeAndSet = useCallback(
    (override: 'auto' | 'reduced') => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      const nav = navigator as NavigatorWithConnection;
      const resolved = resolveExperienceTier({
        prefersReducedMotion: reduced,
        userOverride: override,
        brandDefaultIntensity,
        viewportWidth: window.innerWidth,
        coarsePointer: coarse,
        saveData: Boolean(nav.connection?.saveData),
        effectiveConnectionType: nav.connection?.effectiveType,
        hardwareConcurrency: navigator.hardwareConcurrency,
      });
      setPrefersReducedMotion(reduced);
      setTier(resolved);
    },
    [brandDefaultIntensity],
  );

  useEffect(() => {
    let saved: 'auto' | 'reduced' = 'auto';
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw === 'reduced') saved = 'reduced';
    } catch {
      // Storage unavailable
    }
    setUserOverride(saved);
    computeAndSet(saved);
    setHydrated(true);

    const mqlReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqlDesktop = window.matchMedia('(min-width: 1024px)');
    const onChange = () => computeAndSet(saved);

    mqlReduced.addEventListener('change', onChange);
    mqlDesktop.addEventListener('change', onChange);
    return () => {
      mqlReduced.removeEventListener('change', onChange);
      mqlDesktop.removeEventListener('change', onChange);
    };
  }, [computeAndSet]);

  const toggleUserReducedMotion = useCallback(() => {
    setUserOverride((prev) => {
      const next = prev === 'reduced' ? 'auto' : 'reduced';
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      computeAndSet(next);
      return next;
    });
  }, [computeAndSet]);

  const value = useMemo(
    () => ({
      tier,
      hydrated,
      prefersReducedMotion,
      userOverride,
      toggleUserReducedMotion,
    }),
    [tier, hydrated, prefersReducedMotion, userOverride, toggleUserReducedMotion],
  );

  return (
    <ExperienceTierContext.Provider value={value}>{children}</ExperienceTierContext.Provider>
  );
}

export function useExperienceTier(): ExperienceTierContextValue {
  return useContext(ExperienceTierContext);
}

