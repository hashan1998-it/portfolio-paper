import { test, expect } from '../fixtures/home';

test('skip link shows on focus and moves keyboard focus to main content', async ({
  home,
  browserName,
}) => {
  const skip = home.getByRole('link', { name: 'Skip to content' });
  // The bundled WebKit profile skips links when tabbing.
  if (browserName === 'webkit') await skip.focus();
  else await home.keyboard.press('Tab');
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await home.keyboard.press('Enter');
  await expect(home.getByRole('main')).toBeFocused();
  await expect(home).toHaveURL(/#main-content$/);
});

test.describe('navigation without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('Home stays reachable without horizontal overflow in both themes', async ({
    home,
  }) => {
    const link = home
      .getByRole('navigation', { name: 'Primary' })
      .getByRole('link', { name: 'Home' });
    for (const colorScheme of ['light', 'dark'] as const) {
      await home.emulateMedia({ colorScheme });
      for (const width of [320, 390, 1440]) {
        await home.setViewportSize({ width, height: 900 });
        const toggle = home.locator('.primary-nav summary');
        if (await toggle.isVisible()) await toggle.click();
        await expect(link).toBeInViewport();
        await expect(link).toHaveAttribute('aria-current', 'page');
        expect(
          await home.evaluate(() => document.documentElement.scrollWidth),
        ).toBe(width);
        expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
        if (await toggle.isVisible()) await toggle.click();
      }
    }
    await home.locator('html').evaluate((root) => {
      root.ownerDocument.location.hash = 'main-content';
    });
    await link.click();
    await expect(home).toHaveURL(/\/$/);
  });
});
test('sticky header restores the selected section after reload', async ({
  page,
}) => {
  await page.goto('/#skills');
  for (const id of ['skills', 'experience', 'education', 'about', 'projects']) {
    const nav = page.getByRole('navigation', { name: 'Primary' });
    const link = nav.getByRole('link', { name: id, exact: false });
    if (id !== 'skills') {
      const menu = nav.getByText('Menu', { exact: true });
      if (await menu.isVisible()) await menu.click();
      await link.click();
      await expect(page).toHaveURL(new RegExp('#' + id + '$'));
    }
    await page.reload();
    await expect(
      page.locator('.primary-nav a[aria-current="location"]').first(),
    ).toHaveAttribute('href', '#' + id);
    await expect
      .poll(() =>
        page.evaluate((key) => {
          const header = document
            .querySelector('header')!
            .getBoundingClientRect();
          const top = document.getElementById(key)!.getBoundingClientRect().top;
          return (
            Math.abs(header.top) < 1 &&
            top >= header.bottom - 1 &&
            top < innerHeight
          );
        }, id),
      )
      .toBe(true);
  }
  const toggle = page.locator('.primary-nav summary');
  if (await toggle.isVisible()) await toggle.click();
  await page.getByRole('link', { name: 'Home', exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});
test('sticky header shares the full-width paper background', async ({
  home,
}) => {
  await home.setViewportSize({ width: 928, height: 901 });
  await home.goto('/#skills');
  const cap = home.locator('.paper-cap');
  await expect(cap).toHaveCSS('width', '928px', { timeout: 1500 });
  await expect(home.locator('.masthead')).toHaveCSS(
    'background-color',
    'rgba(0, 0, 0, 0)',
  );
  await expect
    .poll(() =>
      home.evaluate(() =>
        ['::before', '::after'].every(
          (pseudo) =>
            getComputedStyle(document.querySelector('.paper')!, pseudo)
              .backgroundImage ===
            getComputedStyle(document.querySelector('.paper-cap')!, pseudo)
              .backgroundImage,
        ),
      ),
    )
    .toBe(true);
});
test('mobile hamburger and transparent header before hydration', async ({
  page,
}) => {
  await page.setViewportSize({ width: 420, height: 901 });
  await page.route('**/_next/**/*.js*', (r) => r.abort());
  await page.goto('/#skills');
  await page.reload();
  const header = page.locator('.masthead');
  await expect(header).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)', {
    timeout: 1200,
  });
  await expect(header.getByRole('link', { name: 'Home' })).toBeHidden();
  await header.locator('summary').click();
  await expect(header.getByRole('link', { name: 'Home' })).toBeVisible();
});
test('opening the hamburger preserves the selected section', async ({
  page,
}) => {
  await page.setViewportSize({ width: 420, height: 901 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#skills');
  await expect(page.locator('html')).toHaveAttribute(
    'style',
    /--header-height/,
  );
  await expect(page.locator('#skills')).toBeInViewport();
  const toggle = page.locator('.primary-nav summary');
  const before = await page.evaluate(() => scrollY);
  await toggle.click();
  await expect(page.locator('.primary-nav details')).toHaveAttribute(
    'open',
    '',
  );
  expect(Math.abs((await page.evaluate(() => scrollY)) - before)).toBeLessThan(
    2,
  );
  expect(
    await toggle.evaluate((el) => {
      const box = el.getBoundingClientRect();
      const icon = el.querySelector('svg')!.getBoundingClientRect();
      return Math.abs(icon.y + icon.height / 2 - box.y - box.height / 2);
    }),
  ).toBeLessThan(1);
});
test('manual scrolling updates desktop and mobile navigation in both directions', async ({
  page,
}) => {
  await page.goto('/#projects');
  await expect(page.locator('html')).toHaveAttribute(
    'style',
    /--header-height/,
  );
  for (const id of [
    'projects',
    'skills',
    'education',
    'experience',
    'about',
    'home',
    'skills',
  ]) {
    await page.evaluate((key) => {
      if (key === 'home') window.scrollTo({ top: 0, behavior: 'instant' });
      else
        document.getElementById(key)!.scrollIntoView({ behavior: 'instant' });
    }, id);
    for (const group of ['.wide-links', 'details']) {
      await expect(
        page.locator('.primary-nav ' + group + ' a[aria-current]'),
      ).toHaveText(new RegExp('^' + id + '$', 'i'));
    }
  }
});
