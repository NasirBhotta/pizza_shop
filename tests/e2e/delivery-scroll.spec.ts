import { test, expect } from '@playwright/test';

test('delivery scene follows scroll on desktop and mobile', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const track = page.locator('#ingredients [data-scene-progress]');
  await expect.poll(() => track.evaluate((el) => el.getBoundingClientRect().height / window.innerHeight)).toBeGreaterThan(4);
  await track.evaluate((el) => {
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (el.getBoundingClientRect().height - window.innerHeight) / 2, behavior: 'instant' });
  });
  await expect.poll(async () => Number(await track.getAttribute('data-scene-progress'))).toBeGreaterThan(45);
  await expect.poll(async () => Number(await track.getAttribute('data-scene-progress'))).toBeLessThan(55);
  await expect(page.locator('#delivery-buildings')).not.toHaveAttribute('patternTransform', 'translate(0 93)');
});
