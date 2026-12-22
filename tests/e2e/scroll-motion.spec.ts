import { test, expect } from '../fixtures/home';
for (const colorScheme of ['light', 'dark'] as const) {
  test(
    colorScheme + ' scroll reveals play once and stop when motion is disabled',
    async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'no-preference' });
      await page.goto('/');
      await page.addStyleTag({
        content: '.paper-reveal { animation-play-state: paused !important; }',
      });
      const entry = page.locator('.experience article').first();
      await expect(entry).toHaveCSS('animation-name', 'none');
      const show = () =>
        entry.evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
      await show();
      await expect(entry).toHaveCSS('animation-name', 'paper-reveal');
      await entry.evaluate((el) =>
        el.getAnimations().forEach((a) => a.finish()),
      );
      await expect(entry).toHaveCSS('animation-name', 'none');
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      await expect(entry).not.toBeInViewport();
      await show();
      await expect(entry).toBeInViewport();
      await expect(entry).toHaveCSS('animation-name', 'none');
      await page.getByRole('button', { name: 'Motion effects' }).click();
      await page
        .locator('#projects')
        .evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
      await expect(page.locator('#projects')).toHaveCSS(
        'animation-name',
        'none',
      );
      await expect(page.locator('#projects')).toBeVisible();
    },
  );
}
