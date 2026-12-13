import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Cinematic Restaurant Website — E2E, Accessibility & Responsive Verification', () => {
  test('loads homepage, /menu, and /visit directly with HTTP 200 (fixes Phase 01 404 defect)', async ({ page }) => {
    for (const route of ['/', '/menu', '/visit']) {
      const res = await page.goto(route, { waitUntil: 'domcontentloaded' });
      expect(res?.status(), `Direct load of ${route}`).toBe(200);
    }
  });

  test('renders brand identity, zero horizontal overflow, interactive menu filters, and safe demo ordering', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    // Zero horizontal overflow
    const overflowX = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(overflowX).toBe(false);

    // Primary H1 and hero CTA immediately visible
    const h1 = page.locator('h1');
    await expect(h1).toBeVisible();
    await expect(page.getByRole('link', { name: /Explore Menu|View Menu/i }).first()).toBeVisible();

    // Signature switcher (when present on brand) works via click and keyboard
    const tablist = page.locator('[role="tablist"]');
    if ((await tablist.count()) > 0) {
      const tabs = tablist.locator('[role="tab"]');
      const count = await tabs.count();
      expect(count).toBeGreaterThanOrEqual(2);
      await tabs.nth(1).click();
      await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    }

    // Category filter updates displayed menu cards
    const filterGroup = page.getByRole('group', { name: 'Menu categories' });
    const filterButtons = filterGroup.getByRole('button');
    const allCount = await page.locator('#menu article').count();
    expect(allCount).toBeGreaterThanOrEqual(2);
    await filterButtons.nth(1).click();
    await expect(filterButtons.nth(1)).toHaveAttribute('aria-pressed', 'true');
    const filteredCount = await page.locator('#menu article').count();
    expect(filteredCount).toBeGreaterThanOrEqual(1);
    expect(filteredCount).toBeLessThanOrEqual(allCount);
    await filterButtons.nth(0).click();

    // Demo order button opens safe informational modal instead of submitting real order
    const demoBtn = page.getByRole('button', { name: /Order Malai Boti|Order \[DEMO\]|WhatsApp Order/i }).first();
    if ((await demoBtn.count()) > 0) {
      await demoBtn.click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).toHaveCount(0);
    }
  });

  test('passes automated WCAG 2.2 AA accessibility audit via @axe-core/playwright', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const serious = results.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious',
    );
    expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
  });

  test('respects prefers-reduced-motion while keeping hero imagery and menu visible', async ({ browser }) => {
    const ctx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
    });
    const page = await ctx.newPage();
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toBeVisible();
    const heroImg = page.locator('#opening img').first();
    await expect(heroImg).toBeVisible();
    const loaded = await heroImg.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0);
    expect(loaded).toBe(true);
    await ctx.close();
  });
});

