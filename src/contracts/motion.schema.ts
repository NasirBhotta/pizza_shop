import { z } from 'zod';

export const ExperienceTierSchema = z.enum(['full', 'restrained', 'off']);
export type ExperienceTier = z.infer<typeof ExperienceTierSchema>;

export const MotionIntensitySchema = z.enum(['full', 'restrained', 'off']);
export type MotionIntensity = z.infer<typeof MotionIntensitySchema>;

export const MotionPresetIdSchema = z.enum([
  'none',
  'editorial-rise',
  'mask-reveal',
  'text-stagger',
  'layered-parallax',
  'product-rotate',
  'product-scale',
  'studio-dissolve',
  'horizontal-showcase',
  'pinned-story',
]);
export type MotionPresetId = z.infer<typeof MotionPresetIdSchema>;

export const TransitionIdSchema = z.enum([
  'trn-flow-cut',
  'trn-stage-continuous',
  'trn-studio-dissolve',
  'trn-surface-polarity',
  'trn-editorial-rise',
  'trn-aperture-reveal',
]);
export type TransitionId = z.infer<typeof TransitionIdSchema>;

export const MotionPresetParamsSchema = z.object({
  preset: MotionPresetIdSchema,
  durationMs: z.number().min(0).max(800).optional(),
  delayMs: z.number().min(0).max(300).optional(),
  easing: z.string().max(80).optional(),
  staggerMs: z.number().min(0).max(120).optional(),
  maxTranslatePx: z.number().min(0).max(32).optional(),
  maxRotationDeg: z.number().min(-15).max(15).optional(),
  maxScale: z.number().min(1.0).max(1.15).optional(),
  parallaxVh: z.number().min(0).max(0.08).optional(),
  scrollDistanceVh: z.number().min(0).max(120).optional(),
  pinDesktop: z.boolean().optional(),
  scrub: z.union([z.boolean(), z.number().min(0).max(2)]).optional(),
});
export type MotionPresetParams = z.infer<typeof MotionPresetParamsSchema>;

export const MotionConfigSchema = z.object({
  schemaVersion: z.literal('1.0.0'),
  defaultIntensity: MotionIntensitySchema,
  smoothScrollMode: z.literal('native'),
  durationsMs: z.object({
    feedback: z.number().min(0).max(300),
    switcher: z.number().min(0).max(600),
    reveal: z.number().min(0).max(700),
    heroSettle: z.number().min(0).max(800),
  }),
  easings: z.object({
    primary: z.string().min(4).max(80),
    tactile: z.string().min(4).max(80),
  }),
  enableAmbientGlow: z.boolean(),
});
export type MotionConfig = z.infer<typeof MotionConfigSchema>;

export interface SceneConfig {
  readonly sceneId: string;
  readonly motion?: MotionPresetParams;
  readonly transitionOut?: TransitionId;
}

export interface SceneLifecycleContext {
  readonly sceneId: string;
  readonly tier: ExperienceTier;
  readonly prefersReducedMotion: boolean;
  readonly isDesktop: boolean;
}

export interface SceneLifecycleHandle {
  readonly sceneId: string;
  suspend(): void;
  resume(): void;
  dispose(): void;
}

