import { describe, expect, it } from 'vitest';
import { emitThemeCss } from '@design-system';
import { formatMoney, formatOpeningHours } from '@content';
import { resolveAsset } from '@assets';
import { normalizeMotionPreset, resolveExperienceTier } from '@engine';
import { buildRestaurantJsonLd, resolveMapsLink, resolveOrderingAction } from '@integrations';
import { stonePizzaBundle } from '@brands/stone-pizza';
import { demoCafeBundle } from '@brands/demo-cafe';

describe('Theme Emitter, Content Formatters, Motion Presets & Ordering Adapters', () => {
  it('emits distinct deterministic CSS custom properties per brand and blocks CSS injection', () => {
    const spCss = emitThemeCss(stonePizzaBundle.theme);
    const dcCss = emitThemeCss(demoCafeBundle.theme);
    expect(spCss).toContain('--color-surface-stage: #14110F;');
    expect(dcCss).toContain('--color-surface-stage: #1B1411;');
    expect(dcCss).not.toContain('#FF6A2B');

    const badTheme = structuredClone(demoCafeBundle.theme);
    badTheme.semantic.colors.brandPrimary = '#000; } body { display:none }';
    expect(() => emitThemeCss(badTheme)).toThrow(/Disallowed CSS characters/);
  });

  it('formats integer minor-unit prices for USD and PKR plus demo placeholders', () => {
    expect(
      formatMoney({ amountMinor: 525, currencyCode: 'USD' }, demoCafeBundle.brand.currency, 'en-US'),
    ).toBe('$5.25');
    expect(
      formatMoney({ amountMinor: 1450, currencyCode: 'PKR' }, stonePizzaBundle.brand.currency, 'en-PK'),
    ).toContain('1,450');
    expect(
      formatMoney(
        { amountMinor: null, currencyCode: 'PKR', displayPlaceholder: 'PKR [TBD]' },
        stonePizzaBundle.brand.currency,
        'en-PK',
      ),
    ).toBe('PKR [TBD]');
  });

  it('formats opening hours cleanly', () => {
    expect(
      formatOpeningHours({ days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], opens: '07:00', closes: '18:00' }),
    ).toBe('Mon – Fri: 07:00 – 18:00');
  });

  it('resolves responsive assets and returns null safely for missing IDs', () => {
    const hero = resolveAsset(stonePizzaBundle.assets, 'AST-001');
    expect(hero?.desktopSrc).toBe('/brands/stone-pizza/hero-desktop.webp');
    expect(hero?.mobileSrc).toBe('/brands/stone-pizza/hero-mobile.webp');
    expect(resolveAsset(stonePizzaBundle.assets, 'UNKNOWN')).toBeNull();
  });

  it('clamps motion parameters across full, restrained, and off tiers', () => {
    const full = normalizeMotionPreset(
      { preset: 'product-rotate', maxRotationDeg: 14, maxScale: 1.12, pinDesktop: true },
      'full',
    );
    expect(full.maxRotationDeg).toBe(14);
    expect(full.pinDesktop).toBe(true);

    const restrained = normalizeMotionPreset(
      { preset: 'product-rotate', maxRotationDeg: 14, maxScale: 1.12, pinDesktop: true },
      'restrained',
    );
    expect(restrained.maxRotationDeg).toBe(0);
    expect(restrained.pinDesktop).toBe(false);

    const off = normalizeMotionPreset({ preset: 'editorial-rise', durationMs: 500 }, 'off');
    expect(off.durationSec).toBe(0);
    expect(off.preset).toBe('none');
  });

  it('resolves ExperienceTier with accessibility always overriding capability', () => {
    expect(
      resolveExperienceTier({
        prefersReducedMotion: true,
        userOverride: 'auto',
        brandDefaultIntensity: 'full',
        viewportWidth: 1920,
        coarsePointer: false,
        saveData: false,
      }),
    ).toBe('off');

    expect(
      resolveExperienceTier({
        prefersReducedMotion: false,
        userOverride: 'auto',
        brandDefaultIntensity: 'full',
        viewportWidth: 390,
        coarsePointer: true,
        saveData: false,
      }),
    ).toBe('restrained');

    expect(
      resolveExperienceTier({
        prefersReducedMotion: false,
        userOverride: 'auto',
        brandDefaultIntensity: 'full',
        viewportWidth: 1440,
        coarsePointer: false,
        saveData: false,
      }),
    ).toBe('full');
  });

  it('disables live ordering in demo mode and builds encoded WhatsApp prefill in verified production', () => {
    const spChannel = stonePizzaBundle.brand.orderingChannels[0]!;
    const demoAction = resolveOrderingAction(spChannel, 'demo', 'Malai Boti');
    expect(demoAction.disabled).toBe(true);
    expect(demoAction.href).toBeNull();

    const verifiedWa = {
      ...spChannel,
      destination: 'https://wa.me/923001234567',
      verificationStatus: 'verified' as const,
    };
    const liveAction = resolveOrderingAction(verifiedWa, 'production', 'Malai Boti');
    expect(liveAction.disabled).toBe(false);
    expect(liveAction.href).toContain('https://wa.me/923001234567?text=');
    expect(liveAction.href).toContain('Malai%20Boti');
  });

  it('suppresses Restaurant JSON-LD and Maps links in demo mode and emits verified data in production', () => {
    expect(buildRestaurantJsonLd(stonePizzaBundle, 'demo')).toBeNull();
    expect(resolveMapsLink(stonePizzaBundle.brand.location, 'demo')).toBeNull();

    const cafeLd = buildRestaurantJsonLd(demoCafeBundle, 'production');
    expect(cafeLd?.['@type']).toBe('Restaurant');
    expect(cafeLd?.name).toBe('Roast & Oat Coffee');
    expect(resolveMapsLink(demoCafeBundle.brand.location, 'production')).toContain('maps.google.com');
  });
});

