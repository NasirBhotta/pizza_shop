import type { ExperienceTier, MotionIntensity } from '@contracts';

export interface ExperienceSignals {
  readonly prefersReducedMotion: boolean;
  readonly userOverride: 'auto' | 'reduced' | 'enabled';
  readonly brandDefaultIntensity: MotionIntensity;
  readonly viewportWidth: number;
  readonly coarsePointer: boolean;
  readonly saveData: boolean;
  readonly effectiveConnectionType?: string;
  readonly hardwareConcurrency?: number;
}

export function resolveExperienceTier(signals: ExperienceSignals): ExperienceTier {
  if (signals.brandDefaultIntensity === 'off' || signals.userOverride === 'reduced') return 'off';
  if (signals.prefersReducedMotion && signals.userOverride !== 'enabled') return 'off';
  // Scroll transforms use the assets already on the page, even on a slow connection.
  if (
    signals.saveData ||
    signals.effectiveConnectionType === 'slow-2g' ||
    signals.effectiveConnectionType === '2g'
  ) {
    return 'restrained';
  }
  if (signals.brandDefaultIntensity === 'restrained') return 'restrained';
  if (signals.viewportWidth < 1024 || signals.coarsePointer) return 'restrained';
  if (signals.hardwareConcurrency !== undefined && signals.hardwareConcurrency <= 2) {
    return 'restrained';
  }
  return 'full';
}

