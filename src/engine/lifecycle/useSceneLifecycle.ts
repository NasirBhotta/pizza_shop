'use client';

import { useEffect, type RefObject } from 'react';
import type { ExperienceTier, MotionPresetParams } from '@contracts';
import { useExperienceTier } from '../tier/ExperienceTierContext';
import { loadGsapAdapter, type LoadedGsap } from '../motion/gsap-adapter';
import { normalizeMotionPreset, type NormalizedMotionPreset } from '../motion/presets';

export interface SceneSetupHelpers {
  readonly gsap: LoadedGsap['gsap'];
  readonly ScrollTrigger: LoadedGsap['ScrollTrigger'];
  readonly preset: NormalizedMotionPreset;
  readonly tier: ExperienceTier;
  readonly isDesktop: boolean;
}

/**
 * React-19-StrictMode-safe scene lifecycle hook.
 * Runs continuous GSAP ScrollTrigger timelines cleanly across desktop & tablet/mobile
 * whenever motion is enabled (tier !== 'off'), while guaranteeing deterministic
 * gsap.context() + gsap.matchMedia() cleanup on unmount and reduced-motion switches.
 */
export function useSceneLifecycle(
  rootRef: RefObject<HTMLElement | null>,
  motionParams: MotionPresetParams | undefined,
  setupScene: (helpers: SceneSetupHelpers) => void,
) {
  const { tier, hydrated } = useExperienceTier();

  useEffect(() => {
    const root = rootRef.current;
    if (!hydrated || !root || tier === 'off') return;

    let cancelled = false;
    let revertFn: (() => void) | null = null;

    loadGsapAdapter()
      .then(({ gsap, ScrollTrigger }) => {
        if (cancelled || !rootRef.current) return;
        const preset = normalizeMotionPreset(motionParams, tier);
        const mm = gsap.matchMedia();

        mm.add(
          {
            isDesktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
            isCompact: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
          },
          (context) => {
            const isDesktop = Boolean(context.conditions?.isDesktop);
            const ctx = gsap.context(() => {
              setupScene({ gsap, ScrollTrigger, preset, tier, isDesktop });
            }, root);
            return () => ctx.revert();
          },
        );

        if (document.fonts?.ready) {
          document.fonts.ready.then(() => {
            if (!cancelled) ScrollTrigger.refresh();
          });
        }

        revertFn = () => {
          mm.revert();
        };
      })
      .catch(() => {
        // Fail-closed: static SSR HTML remains fully visible & interactive
      });

    return () => {
      cancelled = true;
      revertFn?.();
    };
    // setupScene is expected to be stable or memoized by caller
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, tier, rootRef]);

  return { tier, hydrated };
}
