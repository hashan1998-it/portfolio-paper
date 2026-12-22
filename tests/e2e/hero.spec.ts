import { test, expect } from '../fixtures/home';

test('SC-001 | Professional identity is visible while the entrance animation is paused', async ({
  home,
}) => {
  await home.emulateMedia({ reducedMotion: 'no-preference' });
  await home.reload();
  await home.addStyleTag({
    content: '* { animation-play-state: paused !important; }',
  });
  const name = home.getByRole('heading', {
    level: 1,
    name: 'Hashan Sooriyage',
  });
  await expect(name.locator('span').first()).toHaveCSS(
    'animation-play-state',
    'paused',
  );
  await expect(name).toBeVisible();
  await expect(
    home.getByText('I build accessible interfaces', { exact: false }),
  ).toBeVisible();
});

test('SC-002 | Introduction omits availability when no claim is approved', async ({
  home,
}) => {
  const main = home.getByRole('main');
  await expect(main).toContainText('Frontend Engineer / Full-Stack Engineer');
  await expect(main).toContainText('I build accessible interfaces');
  await expect(main).not.toContainText(
    /\b(availability|available|open to work|seeking|looking for)\b/i,
  );
});
