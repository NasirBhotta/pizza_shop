import type { ThemeConfig } from '@contracts';

const SAFE_CSS_VAL_RE = /^[^;{}<>\\]+$/;

export const ENGINE_PRIMITIVES = {
  touchTargetMinPx: 44,
  scrollMarginTopPx: 88,
  zIndex: {
    base: 1,
    midground: 10,
    foreground: 20,
    overlay: 30,
    chapterRail: 80,
    header: 100,
    drawer: 150,
    skipLink: 200,
  },
} as const;

export function emitThemeCss(theme: ThemeConfig): string {
  const c = theme.semantic.colors;
  const t = theme.semantic.typography;
  const comp = theme.components;
  const p = theme.primitives;

  const entries: ReadonlyArray<readonly [string, string]> = [
    ['--color-surface-stage', c.surfaceStage],
    ['--color-surface-stage-elevated', c.surfaceStageElevated],
    ['--color-surface-editorial', c.surfaceEditorial],
    ['--color-surface-card', c.surfaceCard],
    ['--color-surface-nav-dark', c.surfaceNavDark],
    ['--color-surface-nav-light', c.surfaceNavLight],
    ['--color-ink-on-stage', c.inkOnStage],
    ['--color-ink-muted-stage', c.inkMutedOnStage],
    ['--color-ink-on-editorial', c.inkOnEditorial],
    ['--color-ink-muted-editorial', c.inkMutedOnEditorial],
    ['--color-ink-on-primary', c.inkOnPrimary],
    ['--color-brand-primary', c.brandPrimary],
    ['--color-brand-primary-hover', c.brandPrimaryHover],
    ['--color-brand-secondary', c.brandSecondary],
    ['--color-brand-tertiary', c.brandTertiary ?? c.brandSecondary],
    ['--color-border-stage', c.borderOnStage],
    ['--color-border-editorial', c.borderOnEditorial],
    ['--color-focus-dark', c.focusRingDark],
    ['--color-focus-light', c.focusRingLight],
    ['--gradient-stage-glow', c.stageGlowGradient],
    ['--gradient-scrim-bottom', c.bottomScrimGradient],
    ['--font-display-family', t.displayFamily],
    ['--font-body-family', t.bodyFamily],
    ['--font-mono-family', t.monoFamily],
    ['--type-hero', t.heroSize],
    ['--type-h2', t.h2Size],
    ['--type-h3', t.h3Size],
    ['--type-body', t.bodySize],
    ['--type-product', comp.productTitleSize],
    ['--type-price', comp.priceSize],
    ['--container-max', p.containerMaxWidth],
    ['--section-pad-y', p.sectionPadY],
    ['--radius-sm', p.radii.sm],
    ['--radius-md', p.radii.md],
    ['--radius-card', comp.cardRadius],
    ['--radius-panel', p.radii.panel],
    ['--radius-pill', p.radii.pill],
    ['--nav-height-desktop', comp.navHeightDesktop],
    ['--nav-height-mobile', comp.navHeightMobile],
    ['--nav-max-width', comp.navMaxWidth],
    ['--btn-min-height', comp.buttonMinHeight],
    ['--btn-radius', comp.buttonRadius],
    ['--card-padding', comp.cardPadding],
  ];

  for (const [token, value] of entries) {
    if (!SAFE_CSS_VAL_RE.test(value)) {
      throw new Error(`Disallowed CSS characters in theme token "${token}": ${value}`);
    }
  }

  return `:root {\n${entries.map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}`;
}

