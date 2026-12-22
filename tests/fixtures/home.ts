import { test as base, expect, type Page } from '@playwright/test';
export const test = base.extend<{ home: Page }>({
  home: async ({ page }, use) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('main')).toBeVisible();
    await use(page);
  },
});
export { expect };
