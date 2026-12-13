import { z } from 'zod';

const SAFE_CSS_VALUE = z
  .string()
  .min(1)
  .max(260)
  .regex(/^[^;{}<>\\]+$/, 'CSS token value contains disallowed characters');

const HEX_COLOR = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, 'Color token must be a 6-digit hex color (e.g. #12100E)');

export const SurfacePolaritySchema = z.enum(['dark', 'light']);
export type SurfacePolarity = z.infer<typeof SurfacePolaritySchema>;

export const FontPresetKeySchema = z.enum([
  'anton-jakarta',
  'fraunces-jakarta',
  'cormorant-inter',
  'playfair-jakarta',
]);
export type FontPresetKey = z.infer<typeof FontPresetKeySchema>;

export const ThemeConfigSchema = z.object({
  schemaVersion: z.literal('1.0.0'),
  themeName: z.string().min(2).max(60),
  defaultSurface: SurfacePolaritySchema,
  fontPreset: FontPresetKeySchema,
  primitives: z.object({
    palette: z.record(z.string(), SAFE_CSS_VALUE),
    radii: z.object({
      sm: SAFE_CSS_VALUE,
      md: SAFE_CSS_VALUE,
      card: SAFE_CSS_VALUE,
      panel: SAFE_CSS_VALUE,
      pill: SAFE_CSS_VALUE,
    }),
    containerMaxWidth: SAFE_CSS_VALUE,
    sectionPadY: SAFE_CSS_VALUE,
  }),
  semantic: z.object({
    colors: z.object({
      surfaceStage: HEX_COLOR,
      surfaceStageElevated: HEX_COLOR,
      surfaceEditorial: HEX_COLOR,
      surfaceCard: HEX_COLOR,
      surfaceNavDark: SAFE_CSS_VALUE,
      surfaceNavLight: SAFE_CSS_VALUE,
      inkOnStage: HEX_COLOR,
      inkMutedOnStage: HEX_COLOR,
      inkOnEditorial: HEX_COLOR,
      inkMutedOnEditorial: HEX_COLOR,
      inkOnPrimary: HEX_COLOR,
      brandPrimary: HEX_COLOR,
      brandPrimaryHover: HEX_COLOR,
      brandSecondary: HEX_COLOR,
      brandTertiary: HEX_COLOR.optional(),
      borderOnStage: SAFE_CSS_VALUE,
      borderOnEditorial: SAFE_CSS_VALUE,
      focusRingDark: HEX_COLOR,
      focusRingLight: HEX_COLOR,
      stageGlowGradient: SAFE_CSS_VALUE,
      bottomScrimGradient: SAFE_CSS_VALUE,
    }),
    typography: z.object({
      displayFamily: SAFE_CSS_VALUE,
      bodyFamily: SAFE_CSS_VALUE,
      monoFamily: SAFE_CSS_VALUE,
      heroSize: SAFE_CSS_VALUE,
      h2Size: SAFE_CSS_VALUE,
      h3Size: SAFE_CSS_VALUE,
      bodySize: SAFE_CSS_VALUE,
    }),
  }),
  components: z.object({
    navHeightDesktop: SAFE_CSS_VALUE,
    navHeightMobile: SAFE_CSS_VALUE,
    navMaxWidth: SAFE_CSS_VALUE,
    buttonMinHeight: SAFE_CSS_VALUE,
    buttonRadius: SAFE_CSS_VALUE,
    cardRadius: SAFE_CSS_VALUE,
    cardPadding: SAFE_CSS_VALUE,
    productTitleSize: SAFE_CSS_VALUE,
    priceSize: SAFE_CSS_VALUE,
  }),
});
export type ThemeConfig = z.infer<typeof ThemeConfigSchema>;

