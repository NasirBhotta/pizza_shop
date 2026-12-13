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
import { resolveExperienceTier, type ExperienceSignals } from './resolve-tier';

type Preference = ExperienceSignals['userOverride'];
type DeviceSignals = Omit<ExperienceSignals, 'brandDefaultIntensity' | 'userOverride'>;

interface ExperienceTierContextValue {
  readonly tier: ExperienceTier;
  readonly hydrated: boolean;
  readonly canToggle: boolean;
  readonly toggleUserReducedMotion: () => void;
}

const STORAGE_KEY = 'cre-motion-override';

const ExperienceTierContext = createContext<ExperienceTierContextValue>({
  tier: 'off',
  hydrated: false,
  canToggle: false,
  toggleUserReducedMotion: () => {},
});

interface NavigatorWithConnection extends Navigator {
  connection?: Partial<EventTarget> & {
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
  const [device, setDevice] = useState<DeviceSignals | null>(null);
  const [userOverride, setUserOverride] = useState<Preference>('auto');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 1024px)');
    const coarse = window.matchMedia('(pointer: coarse)');
    const { connection } = navigator as NavigatorWithConnection;
    const updateDevice = () => {
      setDevice({
        prefersReducedMotion: reduced.matches,
        viewportWidth: window.innerWidth,
        coarsePointer: coarse.matches,
        saveData: Boolean(connection?.saveData),
        effectiveConnectionType: connection?.effectiveType,
        hardwareConcurrency: navigator.hardwareConcurrency,
      });
    };
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'reduced' || saved === 'enabled') setUserOverride(saved);
    } catch {
      // The toggle still works in memory when storage is unavailable.
    }
    updateDevice();
    const queries = [reduced, desktop, coarse];
    queries.forEach((query) => query.addEventListener('change', updateDevice));
    connection?.addEventListener?.('change', updateDevice);
    return () => {
      queries.forEach((query) => query.removeEventListener('change', updateDevice));
      connection?.removeEventListener?.('change', updateDevice);
    };
  }, []);

  const tier = device
    ? resolveExperienceTier({ ...device, userOverride, brandDefaultIntensity })
    : 'off';
  const canToggle = device !== null && brandDefaultIntensity !== 'off';

  useEffect(() => {
    if (!device) return;
    const root = document.documentElement;
    root.dataset.motion = tier;
    return () => { delete root.dataset.motion; };
  }, [device, tier]);

  const toggleUserReducedMotion = useCallback(() => {
    if (!canToggle) return;
    // Only override an OS preference after an explicit request on this site.
    const next = tier !== 'off' ? 'reduced' : device.prefersReducedMotion ? 'enabled' : 'auto';
    setUserOverride(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Keep the current choice for this page.
    }
  }, [canToggle, device, tier]);

  const value = useMemo(
    () => ({ tier, hydrated: device !== null, canToggle, toggleUserReducedMotion }),
    [tier, device, canToggle, toggleUserReducedMotion],
  );

  return (
    <ExperienceTierContext.Provider value={value}>{children}</ExperienceTierContext.Provider>
  );
}

export function useExperienceTier(): ExperienceTierContextValue {
  return useContext(ExperienceTierContext);
}

