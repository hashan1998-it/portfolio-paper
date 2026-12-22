import { test, expect } from '@playwright/test';
test('release headers, icon and indexing agree with the configured origin', async ({
  page,
}) => {
  const response = await page.goto('/');
  const headers = response?.headers();
  expect(headers?.['x-powered-by']).toBeUndefined();
  expect(headers?.['x-content-type-options']).toBe('nosniff');
  expect(headers?.['content-security-policy']).toContain(
    "frame-ancestors 'none'",
  );
  const icon = await page
    .locator('link[rel="icon"][type="image/svg+xml"]')
    .first()
    .getAttribute('href');
  expect(icon).toBeTruthy();
  expect((await page.request.get(icon || '/missing')).ok()).toBe(true);
  if (!process.env.SITE_ORIGIN)
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute(
      'content',
      /noindex/,
    );
});
