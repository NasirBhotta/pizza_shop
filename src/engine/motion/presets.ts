import type { ExperienceTier, MotionPresetParams } from '@contracts';

export interface NormalizedMotionPreset {
  readonly preset: MotionPresetParams['preset'];
  readonly durationSec: number;
  readonly delaySec: number;
  readonly easing: string;
  readonly staggerSec: number;
  readonly maxTranslatePx: number;
  readonly maxRotationDeg: number;
  readonly maxScale: number;
  readonly parallaxVh: number;
  readonly scrollDistanceVh: number;
  readonly pinDesktop: boolean;
  readonly scrub: boolean | number;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Enforces hard engine safety bounds across all brand motion configs.
 * Automatically zeros parallax, pinning, rotation, and scale under 'off' tier.
 */
export function normalizeMotionPreset(
  params: MotionPresetParams | undefined,
  tier: ExperienceTier,
): NormalizedMotionPreset {
  const base = params ?? { preset: 'none' };
  if (tier === 'off' || base.preset === 'none') {
    return {
      preset: 'none',
      durationSec: 0,
      delaySec: 0,
      easing: 'none',
      staggerSec: 0,
      maxTranslatePx: 0,
      maxRotationDeg: 0,
      maxScale: 1,
      parallaxVh: 0,
      scrollDistanceVh: 0,
      pinDesktop: false,
      scrub: false,
    };
  }

  const isRestrained = tier === 'restrained';
  return {
    preset: base.preset,
    durationSec: clamp(base.durationMs ?? 380, 0, isRestrained ? 450 : 800) / 1000,
    delaySec: clamp(base.delayMs ?? 0, 0, 300) / 1000,
    easing: base.easing ?? 'power3.out',
    staggerSec: clamp(base.staggerMs ?? 60, 0, 120) / 1000,
    maxTranslatePx: clamp(base.maxTranslatePx ?? 18, 0, isRestrained ? 12 : 32),
    maxRotationDeg: isRestrained ? 0 : clamp(base.maxRotationDeg ?? 0, -15, 15),
    maxScale: isRestrained ? 1 : clamp(base.maxScale ?? 1, 1, 1.15),
    parallaxVh: isRestrained ? 0 : clamp(base.parallaxVh ?? 0, 0, 0.08),
    scrollDistanceVh: isRestrained ? 0 : clamp(base.scrollDistanceVh ?? 0, 0, 120),
    pinDesktop: isRestrained ? false : Boolean(base.pinDesktop),
    scrub: isRestrained ? false : (base.scrub ?? false),
  };
}

