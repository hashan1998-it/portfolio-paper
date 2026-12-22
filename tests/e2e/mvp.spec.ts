import { AxeBuilder } from '@axe-core/playwright';
import { test, expect } from '../fixtures/home';
for (const route of ['resume', 'contact', 'privacy', 'projects']) {
  test('MVP direct access ' + route, async ({ page }) => {
    expect((await page.goto('/' + route))?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('contentinfo')).toBeVisible();
    if (route === 'resume') {
      for (const link of await page.locator('a[download]').all()) {
        const pdf = await page.request.get((await link.getAttribute('href'))!);
        expect(pdf.headers()['content-type']).toContain('application/pdf');
      }
      await expect(page.locator('a[download]')).toHaveCount(2);
    }
    if (route === 'contact') {
      await page.getByRole('button', { name: 'Send inquiry' }).click();
      await expect(page.locator('form').getByRole('alert')).toBeVisible();
    }
  });
}

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme, reducedMotion: 'reduce' });
    test('MVP accessibility and narrow reflow', async ({ page }) => {
      test.setTimeout(90000);
      for (const route of ['resume', 'contact', 'projects', 'privacy']) {
        await page.goto('/' + route);
        const report = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(
          report.violations.map((v) => [
            route,
            v.id,
            v.nodes.map((n) => n.target),
          ]),
        ).toEqual([]);
        await page.setViewportSize({ width: 320, height: 740 });
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
        await page.setViewportSize({ width: 1440, height: 900 });
      }
    });
  });
}
test('contact recovery keeps the message and records only confirmed acceptance', async ({
  page,
}) => {
  await page.goto('/contact');
  await page.getByLabel('Name', { exact: true }).fill('Test User');
  await page.getByLabel('Email', { exact: true }).fill('me@example.com');
  await page.getByLabel('Inquiry type').selectOption('GENERAL');
  const message = page.getByLabel('Message', { exact: true });
  await message.fill('Synthetic inquiry.');
  let code = 503;
  await page.route('**/contact/send', (r) => r.fulfill({ status: code }));
  const send = page.getByRole('button', { name: 'Send inquiry' });
  await send.click();
  await expect(page.locator('form [role=alert]')).toContainText('unavailable');
  await expect(message).toHaveValue('Synthetic inquiry.');
  code = 202;
  await send.click();
  await expect(page.getByRole('status')).toContainText('accepted');
  await expect(message).toHaveValue('');
  await expect
    .poll(() =>
      page.evaluate(
        () => performance.getEntriesByName('portfolio:contact').length,
      ),
    )
    .toBe(1);
});
