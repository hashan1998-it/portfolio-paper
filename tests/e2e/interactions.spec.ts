import { test, expect } from '../fixtures/home';
for (const colorScheme of ['light', 'dark'] as const) {
  test(
    colorScheme + ' scroll progress and keyboard return to top',
    async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto('/#skills');
      const top = page.getByRole('button', { name: 'Back to top' });
      await expect(top).toBeVisible();
      await expect
        .poll(() =>
          top.evaluate((el) =>
            parseFloat(getComputedStyle(el).getPropertyValue('--progress')),
          ),
        )
        .toBeGreaterThan(0);
      await expect(top).toHaveCSS('transition-duration', '0s');
      await top.press('Enter');
      await expect(page).toHaveURL(/\/$/);
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      await expect(top).toBeHidden();
      await expect(page.getByRole('main')).toBeFocused();
    },
  );
}
test('interaction motion follows the site preference', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Color theme' });
  await toggle.click();
  const panel = page.locator('.theme-options');
  await expect(panel).toHaveCSS('animation-name', 'picker-in');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Motion effects' }).click();
  await toggle.click();
  await expect(panel).toHaveCSS('animation-name', 'none');
  await expect(page.locator('.project-preview img').first()).toHaveCSS(
    'transition-duration',
    '0s',
  );
});
