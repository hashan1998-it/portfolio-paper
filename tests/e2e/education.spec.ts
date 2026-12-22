import { test, expect } from '../fixtures/home';
for (const colorScheme of ['light', 'dark'] as const) {
  test(
    colorScheme +
      ' education is independently navigable between experience and skills',
    async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto('/');
      await expect(page.getByRole('contentinfo')).not.toContainText(
        'Polonnaruwa',
      );
      const nav = page.getByRole('navigation', { name: 'Primary' });
      const menu = nav.locator('summary');
      if (await menu.isVisible()) await menu.click();
      await nav.getByRole('link', { name: 'Education' }).click();
      await expect(page).toHaveURL(/#education$/);
      const section = page.getByRole('region', { name: /Education/ });
      await expect(section.locator('h2')).toBeFocused();
      await expect(section.locator('h3')).toHaveText(
        'BSc (Hons) in Computing and Information Systems',
      );
      await expect(section).toContainText(
        'Sabaragamuwa University of Sri Lanka',
      );
      const results = section.locator('.employer + p');
      await expect(results).toHaveText(
        'Second Class Upper Division · GPA 3.67/4.00',
      );
      await expect(results).toBeVisible();
      await expect(section).toContainText('October 2020 – April 2025');
      await expect(
        page.locator(
          'section:has(#experience) + section:has(#education) + section:has(#skills)',
        ),
      ).toHaveCount(1);
      await expect(section.locator('h3')).toBeInViewport();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    },
  );
}
