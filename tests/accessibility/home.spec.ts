import { AxeBuilder } from '@axe-core/playwright';
import { test, expect } from '../fixtures/home';
for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme, reducedMotion: 'reduce' });
    test('home has no automated WCAG A or AA violations', async ({
      home,
    }, info) => {
      const report = await new AxeBuilder({ page: home })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      await info.attach('manual-review.json', {
        body: JSON.stringify(report.incomplete),
        contentType: 'application/json',
      });
      expect(
        report.violations.map(({ id, nodes }) => ({
          id,
          targets: nodes.map((n) => n.target),
        })),
      ).toEqual([]);
    });
  });
}
