import { test, expect } from '../fixtures/home';
import { AxeBuilder } from '@axe-core/playwright';
for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme, reducedMotion: 'reduce' });
    test('US-003 biography is accessible and responsive on direct entry', async ({
      page,
    }) => {
      const response = await page.goto('/about');
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toContainText(
        'Reliable engineering.',
      );
      await expect(
        page.getByRole('region', { name: 'About me' }),
      ).toContainText('AI-assisted workflows with human oversight');
      await expect(page.locator('.biography p').first()).toHaveCSS(
        'animation-name',
        'none',
      );
      for (const width of [320, 390, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBe(width);
      }
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(results.violations.map((v) => v.id)).toEqual([]);
    });
  });
}
test('mobile navigation opens, closes and returns focus', async ({ home }) => {
  await home.setViewportSize({ width: 390, height: 844 });
  const menu = home.getByText('Menu', { exact: true });
  await menu.click();
  const link = home
    .getByRole('navigation')
    .getByRole('link', { name: 'About' });
  await link.press('Escape');
  await expect(menu).toBeFocused();
  await expect(link).toBeHidden();
  await menu.press('Enter');
  await link.click();
  await expect(home).toHaveURL(/\/#about$/);
  await expect(home.locator('#about')).toBeInViewport();
  await expect(home.locator('#experience')).toBeAttached();
  await expect(home.locator('#about')).toHaveCSS('outline-style', 'none');
});
test.describe('progressive enhancement', () => {
  test.use({ javaScriptEnabled: false });
  test('About remains reachable and readable', async ({ home }) => {
    const menu = home.getByText('Menu', { exact: true });
    if (await menu.isVisible()) await menu.click();
    await home
      .getByRole('navigation')
      .getByRole('link', { name: 'About' })
      .click();
    await expect(home.getByRole('region', { name: 'About me' })).toContainText(
      'engineers enjoy maintaining.',
    );
  });
});
