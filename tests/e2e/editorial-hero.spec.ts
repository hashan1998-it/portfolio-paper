import { test, expect } from '../fixtures/home';

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme, reducedMotion: 'reduce' });
    test('Editorial Letter copy fits and the headline leads at all widths', async ({
      home,
    }) => {
      const hero = home.getByRole('main');
      const heading = hero.getByRole('heading', {
        name: 'Hashan Sooriyage',
        level: 1,
      });
      const headline = hero.locator('.headline');
      for (const [width, height] of [
        [320, 568],
        [390, 844],
        [1440, 900],
      ] as const) {
        await home.setViewportSize({ width, height });
        await expect(heading).toBeVisible();
        const avatar = home.locator('.hero-avatar');
        await expect(avatar).toHaveCSS('width', width <= 840 ? '80px' : '96px');
        await expect(avatar).toHaveCSS(
          'background-color',
          colorScheme === 'light' ? 'rgb(216, 172, 139)' : 'rgb(147, 83, 55)',
        );
        await expect
          .poll(() =>
            avatar
              .locator('img')
              .evaluate((img) =>
                img instanceof HTMLImageElement ? img.naturalWidth : 0,
              ),
          )
          .toBeGreaterThan(0);
        await expect(headline).toHaveCSS('text-align', 'center');
        await expect(hero.locator('.intro')).toBeVisible();
        const layout = await headline.evaluate((element) => {
          const name = document.querySelector('h1');
          if (!name) throw new Error('Expected a name heading');
          const range = document.createRange();
          range.selectNodeContents(element);
          return {
            scrollWidth: document.documentElement.scrollWidth,
            headlineLeads:
              parseFloat(getComputedStyle(element).fontSize) >
              parseFloat(getComputedStyle(name).fontSize),
            textFits: [...range.getClientRects()].every(
              ({ left, right }) => left >= 0 && right <= innerWidth,
            ),
          };
        });
        expect(layout).toEqual({
          scrollWidth: width,
          headlineLeads: true,
          textFits: true,
        });
      }
    });
  });
}
