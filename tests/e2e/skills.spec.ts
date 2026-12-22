import { test, expect } from '../fixtures/home';
for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });
    test('SC-003 and SC-004 filter skills and open evidence by keyboard', async ({
      page,
    }) => {
      await page.goto(colorScheme === 'light' ? '/' : '/about');
      const menu = page.getByText('Menu', { exact: true });
      if (await menu.isVisible()) await menu.click();
      await page.getByRole('link', { name: 'Skills' }).click();
      const section = page.getByRole('region', { name: 'Technical skills.' });
      await expect(section.getByRole('heading', { level: 2 })).toBeFocused();
      await expect(section.getByRole('heading', { level: 3 })).toHaveCount(9);
      expect(
        await section
          .locator('.skill-grid')
          .evaluate(
            (el) => getComputedStyle(el).gridTemplateColumns.split(' ').length,
          ),
      ).toBe((page.viewportSize()?.width ?? 0) > 768 ? 2 : 1);
      const experienceIcons = page.locator('.experience .technology svg');
      await expect(experienceIcons).toHaveCount(12);
      await expect
        .poll(() =>
          experienceIcons.evaluateAll((nodes) =>
            nodes.every(
              (node) =>
                node instanceof SVGSVGElement &&
                node.getBBox().width > 0 &&
                node.getBoundingClientRect().right <= innerWidth,
            ),
          ),
        )
        .toBe(true);
      const icons = section.locator('li svg');
      await expect(icons).toHaveCount(41);
      await expect
        .poll(() =>
          icons.evaluateAll((nodes) =>
            nodes.every(
              (node) =>
                node instanceof SVGSVGElement && node.getBBox().width > 0,
            ),
          ),
        )
        .toBe(true);
      const react = section.getByRole('button', { name: 'React', exact: true });
      const icon = react.locator('svg');
      const ink =
        colorScheme === 'light' ? 'rgb(33, 30, 27)' : 'rgb(246, 238, 226)';
      await expect(react).toHaveText('React');
      await expect(icon).toHaveCSS(
        'color',
        colorScheme === 'light' ? 'rgb(33, 30, 27)' : 'rgb(246, 238, 226)',
      );
      if (await page.evaluate(() => matchMedia('(hover:hover)').matches)) {
        await react.hover();
        await expect(react).toHaveCSS('color', ink);
        await expect(react).toHaveCSS('text-decoration-line', 'none');
        await expect(icon).toHaveCSS('color', ink);
        await page.mouse.move(0, 0);
      }
      await react.focus();
      await expect(icon).toHaveCSS('color', ink);
      await section.getByRole('button', { name: 'Frontend' }).press('Enter');
      await expect(section.getByRole('heading', { level: 3 })).toHaveCount(1);
      await section
        .getByRole('button', { name: 'React', exact: true })
        .press('Space');
      await expect(react).toHaveText('React');
      await expect(section.getByText(/Panthiya/)).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await section.getByRole('button', { name: 'All' }).click();
      await expect(section.getByText('Redux Toolkit')).toBeVisible();
      await expect(section.getByRole('status')).toHaveCount(0);
    });
  });
}
