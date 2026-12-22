import { test, expect } from '../fixtures/home';
for (const route of ['/', '/about']) {
  test(
    'Experience navigation focuses the timeline from ' + route,
    async ({ page }) => {
      await page.goto(route);
      const menu = page.getByText('Menu', { exact: true });
      if (await menu.isVisible()) await menu.click();
      await page.getByRole('link', { name: 'Experience' }).click();
      await expect(page).toHaveURL(/\/#experience$/);
      const heading = page.getByRole('heading', {
        name: 'Professional experience.',
      });
      await expect(heading).toBeFocused();
      await expect(heading).toBeInViewport();
      await expect(page.getByRole('article').first()).toContainText(
        'July 2025 – Present',
      );
    },
  );
}
