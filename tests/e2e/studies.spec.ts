import { test, expect } from '../fixtures/home';
import { AxeBuilder } from '@axe-core/playwright';
for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });
    test('SC-005 read both published case studies and return to selected work', async ({
      home,
    }) => {
      await home
        .getByRole('link', { name: /Read case study for Panthiya/ })
        .click();
      for (const name of ['Panthiya', 'NumCheck']) {
        await expect(home).toHaveURL(
          new RegExp('/projects/' + name.toLowerCase() + '$'),
        );
        await expect(home).toHaveTitle(new RegExp(name));
        await expect(home.getByRole('heading', { level: 1 })).toContainText(
          name,
        );
        await expect(home.locator('article section')).toHaveCount(4);
        expect(
          await home.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
        expect(
          (
            await new AxeBuilder({ page: home })
              .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
              .analyze()
          ).violations.map((v) => v.id),
        ).toEqual([]);
        if (name === 'Panthiya')
          await home.getByRole('link', { name: /Next project/ }).click();
      }
      await expect(
        home.getByRole('link', { name: /Previous project/ }),
      ).toHaveAttribute('href', '/projects/panthiya');
      await home.getByRole('link', { name: 'Back to projects' }).click();
      await expect(home).toHaveURL(/\/#projects$/);
    });
  });
}
test('unknown and unpublished slugs return 404', async ({ request }) => {
  for (const slug of ['missing', 'draft'])
    expect((await request.get('/projects/' + slug)).status()).toBe(404);
});
