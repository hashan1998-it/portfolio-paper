import { test, expect } from '../fixtures/home';
test('home identifies the owner and reflows at 320 CSS pixels', async ({
  home,
}) => {
  await expect(
    home.getByRole('heading', { level: 1, name: 'Hashan Sooriyage' }),
  ).toBeVisible();
  await home.setViewportSize({ width: 320, height: 640 });
  expect(
    await home.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
test('unknown routes return 404', async ({ request }) => {
  expect((await request.get('/missing-portfolio-route')).status()).toBe(404);
});
