import { test, expect } from '../fixtures/home';
test('keyboard settings persist and system reduced motion wins', async ({
  home,
}) => {
  const theme = home.getByRole('button', { name: 'Color theme' });
  const motion = home.getByRole('button', { name: 'Motion effects' });
  await home.emulateMedia({
    colorScheme: 'light',
    reducedMotion: 'no-preference',
  });
  await expect(home.locator('body')).toHaveCSS(
    'background-color',
    'rgb(244, 238, 229)',
  );
  await theme.press('Enter');
  await home.getByRole('button', { name: 'Dark', exact: true }).press('Enter');
  await theme.press('Tab');
  await expect(motion).toBeFocused();
  await motion.press('Space');
  await home.reload();
  await expect(theme).toHaveAttribute('title', 'Color theme: dark');
  await expect(motion).toHaveAttribute('aria-pressed', 'false');
  await expect(home.locator('body')).toHaveCSS(
    'background-color',
    'rgb(27, 26, 24)',
  );
  await motion.click();
  await home.emulateMedia({ reducedMotion: 'reduce' });
  await expect(home.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  await expect(home.getByRole('heading', { level: 1 })).toBeVisible();
});
test('denied storage leaves theme controls usable', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('blocked');
      },
    });
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Color theme' }).click();
  await page.getByRole('button', { name: 'Light', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});
test('Living Paper follows the desktop pointer and stays static on mobile', async ({
  home,
}) => {
  await home.emulateMedia({ reducedMotion: 'no-preference' });
  const paper = home.locator('.paper');
  await expect
    .poll(() =>
      paper.evaluate((el) => getComputedStyle(el, '::after').backgroundImage),
    )
    .toContain('data:image/png');
  const position = () =>
    paper.evaluate((el) => getComputedStyle(el).getPropertyValue('--light-x'));
  await home.mouse.move(30, 55);
  if (
    await home.evaluate(
      () => matchMedia('(max-width: 48rem), (pointer: coarse)').matches,
    )
  ) {
    await home.mouse.move(100, 120);
    expect(await position()).toBe('');
  } else {
    await expect.poll(position).toBe('30px');
  }
  const toggle = home.getByRole('button', { name: 'Motion effects' });
  await toggle.click();
  await expect.poll(position).toBe('');
  await toggle.click();
  await home.emulateMedia({ reducedMotion: 'reduce' });
  await home.mouse.move(120, 140);
  await expect.poll(position).toBe('');
});
test('identity remains readable without scripts', async ({ browser }) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 640 },
  });
  try {
    await page.goto('http://127.0.0.1:43872/');
    await expect(
      page.getByRole('heading', { name: 'Hashan Sooriyage' }),
    ).toBeVisible();
  } finally {
    await page.close();
  }
});

test('theme picker stays on screen and dismisses', async ({ home }) => {
  for (const width of [956, 320]) {
    await home.setViewportSize({ width, height: 901 });
    const trigger = home.getByRole('button', { name: 'Color theme' });
    await trigger.click();
    const panel = home.getByRole('group', { name: 'Choose theme' });
    await expect(panel).toBeVisible();
    expect(
      await panel.evaluate(
        (el) =>
          el.getBoundingClientRect().left >= 0 &&
          el.getBoundingClientRect().right <= innerWidth,
      ),
    ).toBe(true);
    await panel.getByRole('button', { name: 'Auto' }).press('Escape');
    await expect(trigger).toBeFocused();
    await trigger.click();
    await home.locator('h1').click();
    await expect(panel).toBeHidden();
  }
});
for (const saved of ['dark', 'light'] as const) {
  test(
    'saved ' + saved + ' and disabled motion render before hydration',
    async ({ page }) => {
      await page.emulateMedia({
        colorScheme: saved === 'dark' ? 'light' : 'dark',
        reducedMotion: 'no-preference',
      });
      await page.goto('/');
      await page.evaluate((value) => {
        localStorage.setItem('paper-theme', value);
        localStorage.setItem('paper-motion', 'off');
      }, saved);
      await page.route('**/_next/**/*.js*', (route) => route.abort());
      await page.reload({ waitUntil: 'domcontentloaded' });
      await expect(page.locator('html')).toHaveAttribute('data-theme', saved, {
        timeout: 1500,
      });
      await expect(page.locator('body')).toHaveCSS(
        'background-color',
        saved === 'dark' ? 'rgb(27, 26, 24)' : 'rgb(244, 238, 229)',
      );
      await expect(page.locator('.letter h1 span').first()).toHaveCSS(
        'animation-name',
        'none',
      );
      await expect(
        page.locator('.theme-picker > button svg:visible'),
      ).toHaveCount(1);
      await expect(
        page.locator('.theme-picker > button svg:visible'),
      ).toHaveAttribute('data-icon', saved);
      await expect(page.locator('.motion-off')).toBeVisible();
    },
  );
}
