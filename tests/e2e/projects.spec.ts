import { test, expect } from '../fixtures/home';
for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });
    test('US-008 and US-009 show responsive featured work and available links', async ({
      page,
    }) => {
      await page.goto(colorScheme === 'light' ? '/' : '/about');
      const menu = page.getByText('Menu', { exact: true });
      if (await menu.isVisible()) await menu.click();
      await page.getByRole('link', { name: 'Projects' }).click();
      const section = page.getByRole('region', { name: 'Selected work.' });
      await expect(section.getByRole('heading', { level: 2 })).toBeFocused();
      await expect(
        section.getByRole('link', { name: /GitHub|Live demo/ }),
      ).toHaveCount(3);
      for (const name of ['Panthiya', 'NumCheck']) {
        const card = section.getByRole('article', { name });
        const image = card.getByRole('img');
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() =>
            image.evaluate(
              (img) => img instanceof HTMLImageElement && img.naturalWidth > 0,
            ),
          )
          .toBe(true);
        expect(
          await card.evaluate((el) => {
            const text = el.children[0]!.getBoundingClientRect();
            const preview = el.children[1]!.getBoundingClientRect();
            return (
              preview.right <= innerWidth &&
              (innerWidth > 832
                ? preview.left >= text.right
                : preview.top >= text.bottom)
            );
          }),
        ).toBe(true);
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    });
  });
}
