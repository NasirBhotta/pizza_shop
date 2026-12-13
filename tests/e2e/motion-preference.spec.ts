import { expect, test } from '@playwright/test';

test('a saved motion preference can be changed and survives a breakpoint change', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const control = page.locator('footer').getByRole('button', { name: 'Reduce motion' });
  const play = page.locator('#opening').getByRole('button', { name: 'Play animations' });
  await control.click();
  await expect(play).toBeVisible();
  await page.reload();
  await expect(play).toBeVisible();
  await play.click();
  await expect(control).toBeVisible();
  const { width } = page.viewportSize()!;
  await page.setViewportSize({ width: width < 1024 ? 1280 : 390, height: 844 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.mouse.wheel(0, 420);
  await expect.poll(() => page.locator('h1 span').first().evaluate((el) => el.getBoundingClientRect().left))
    .toBeLessThan(-40);
  await page.reload();
  await expect(control).toBeVisible();
});

test('system reduced motion starts static until the visitor opts in', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const play = page.locator('#opening').getByRole('button', { name: 'Play animations' });
  await expect(play).toBeInViewport();
  const panel = page.locator('#opening [data-scene-progress] > div');
  await expect(panel).toHaveCSS('position', 'relative');
  await play.click();
  await expect(panel).toHaveCSS('position', 'sticky');
  await page.mouse.wheel(0, 420);
  await expect.poll(() => page.locator('h1 span').first().evaluate((el) => el.getBoundingClientRect().left))
    .toBeLessThan(-40);
});
