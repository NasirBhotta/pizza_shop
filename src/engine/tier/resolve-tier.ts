import type { ExperienceTier, MotionIntensity } from '@contracts';

export interface ExperienceSignals {
  readonly prefersReducedMotion: boolean;
  readonly userOverride: 'auto' | 'reduced';
  readonly brandDefaultIntensity: MotionIntensity;
  readonly viewportWidth: number;
  readonly coarsePointer: boolean;
  readonly saveData: boolean;
  readonly effectiveConnectionType?: string;
  readonly hardwareConcurrency?: number;
}

/**
 * Pure deterministic tier resolver.
 * Accessibility & explicit user reduced-motion choice ALWAYS win over capability signals.
 */
export function resolveExperienceTier(signals: ExperienceSignals): ExperienceTier {
  if (signals.prefersReducedMotion || signals.userOverride === 'reduced') return 'off';
  if (signals.brandDefaultIntensity === 'off') return 'off';
  if (signals.saveData) return 'off';
  if (
    signals.effectiveConnectionType === 'slow-2g' ||
    signals.effectiveConnectionType === '2g'
  ) {
    return 'off';
  }
  if (signals.brandDefaultIntensity === 'restrained') return 'restrained';
  if (signals.viewportWidth < 1024 || signals.coarsePointer) return 'restrained';
  if (signals.hardwareConcurrency !== undefined && signals.hardwareConcurrency <= 2) {
    return 'restrained';
  }
  return 'full';
}

