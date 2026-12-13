import { test, expect, type Locator } from '@playwright/test';

function centerX(locator: Locator) {
  return locator.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    return rect.left + rect.width / 2;
  });
}

test.use({ reducedMotion: 'no-preference' });

for (const network of ['default', '2g', 'save-data']) {
  test(`scroll moves the headline and pizza and reverses the delivery ride (${network})`, async ({ page }) => {
    if (network !== 'default') {
      await page.addInitScript((mode) => {
        Object.defineProperty(navigator, 'connection', {
          value: Object.assign(new EventTarget(), {
            effectiveType: mode === '2g' ? '2g' : '4g',
            saveData: mode === 'save-data',
          }),
        });
      }, network);
    }
    await page.goto('/');
    const { width, height } = page.viewportSize()!;
    const title = page.locator('#opening h1 span').first();
    await expect(page.locator('#opening [data-scene-progress] > div')).toHaveCSS('position', 'sticky');
    const initialTitle = await centerX(title);
    await page.mouse.wheel(0, height * 0.7);
    await expect.poll(() => centerX(title)).toBeLessThan(initialTitle - width * 0.1);
    await expect(title).toBeInViewport();

    await page.locator('#reveal').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
    const pizza = page.locator('#reveal img[src*="pizza-overhead"]');
    const initialPizza = await centerX(pizza);
    await page.mouse.wheel(0, height * 0.65);
    await expect.poll(() => centerX(pizza)).toBeLessThan(initialPizza - width * 0.15);
    await expect(pizza).toBeInViewport();

    const ride = page.locator('#ingredients');
    const bike = ride.locator('.delivery-bike');
    const caption = ride.locator('h2');
    const travel = await ride.evaluate((el) => {
      el.scrollIntoView({ behavior: 'instant' });
      return el.getBoundingClientRect().height - innerHeight;
    });
    await expect(caption).toHaveText('You order.');
    await expect(bike).toBeInViewport();
    const start = await centerX(bike);
    await page.mouse.wheel(0, travel * 0.5);
    await expect(caption).toHaveText('We pack.');
    await expect.poll(() => centerX(bike)).toBeGreaterThan(start + width * 0.1);
    await page.mouse.wheel(0, travel * 0.42);
    await expect(caption).toHaveText('You eat.');
    await expect.poll(() => centerX(bike)).toBeGreaterThan(start + width * 0.22);
    await expect(bike).toBeInViewport();
    await page.mouse.wheel(0, -travel * 0.9);
    await expect(caption).toHaveText('You order.');
    await expect.poll(() => centerX(bike)).toBeLessThan(start + width * 0.06);
    await expect(bike).toBeInViewport();
  });
}
