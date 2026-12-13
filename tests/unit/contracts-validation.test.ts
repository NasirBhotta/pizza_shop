import { describe, expect, it } from 'vitest';
import { computeContrastRatio, validateBrandBundle } from '@contracts';
import { stonePizzaBundle } from '@brands/stone-pizza';
import { demoCafeBundle } from '@brands/demo-cafe';

describe('BrandBundle Zod Validation & Production Gate', () => {
  const spExts = new Set(['stone-pizza:ingredient-converge']);

  it('passes stone-pizza in demo mode', () => {
    const res = validateBrandBundle(stonePizzaBundle, 'demo', spExts);
    expect(res.ok).toBe(true);
    expect(res.errors).toEqual([]);
  });

  it('blocks stone-pizza in production mode due to unverified demo placeholders', () => {
    const res = validateBrandBundle(stonePizzaBundle, 'production', spExts);
    expect(res.ok).toBe(false);
    expect(res.errors.length).toBeGreaterThanOrEqual(5);
    expect(res.errors.some((e) => e.includes('Production gate blocked'))).toBe(true);
  });

  it('passes verified fictional demo-cafe in both demo and production modes', () => {
    expect(validateBrandBundle(demoCafeBundle, 'demo').ok).toBe(true);
    expect(validateBrandBundle(demoCafeBundle, 'production').ok).toBe(true);
  });

  it('rejects javascript: ordering URL injection', () => {
    const bad = structuredClone(demoCafeBundle);
    bad.brand.orderingChannels[0]!.destination = 'javascript:alert(1)';
    const res = validateBrandBundle(bad, 'demo');
    expect(res.ok).toBe(false);
    expect(res.errors.some((e) => e.includes('https:// or tel:'))).toBe(true);
  });

  it('rejects dangling heroAssetId references', () => {
    const bad = structuredClone(demoCafeBundle);
    const hero = bad.sections[0];
    if (hero && hero.type === 'hero-opening') hero.heroAssetId = 'MISSING-999';
    const res = validateBrandBundle(bad, 'demo');
    expect(res.ok).toBe(false);
    expect(res.errors.some((e) => e.includes('MISSING-999'))).toBe(true);
  });

  it('rejects non-decorative assets with missing alt text', () => {
    const bad = structuredClone(demoCafeBundle);
    bad.assets.assets['CAFE-001']!.alt = '';
    const res = validateBrandBundle(bad, 'demo');
    expect(res.ok).toBe(false);
    expect(res.errors.some((e) => e.includes('descriptive alt text'))).toBe(true);
  });

  it('rejects out-of-bounds motion parameters (rotation > 15deg, scrollDistanceVh > 120)', () => {
    const bad = structuredClone(stonePizzaBundle);
    bad.sections[1]!.motion = {
      preset: 'product-rotate',
      maxRotationDeg: 90,
      scrollDistanceVh: 500,
    };
    const res = validateBrandBundle(bad, 'demo', spExts);
    expect(res.ok).toBe(false);
  });

  it('rejects low-contrast themes failing WCAG AA', () => {
    const bad = structuredClone(demoCafeBundle);
    bad.theme.semantic.colors.inkOnStage = '#261E1A';
    const res = validateBrandBundle(bad, 'demo');
    expect(res.ok).toBe(false);
    expect(res.errors.some((e) => e.includes('WCAG contrast failure'))).toBe(true);
  });

  it('computes accurate contrast ratios for Hearth & Craft palette', () => {
    expect(computeContrastRatio('#12100E', '#F6F1E9')).toBeGreaterThan(16);
    expect(computeContrastRatio('#F3ECE1', '#181512')).toBeGreaterThan(15);
  });
});

