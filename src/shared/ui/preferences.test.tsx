// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { renderToString } from 'react-dom/server';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { Preferences } from './preferences';
it('updates the page, persists the preference and works without storage', async () => {
  const user = userEvent.setup();
  render(<Preferences />);
  const theme = screen.getByRole('button', { name: 'Color theme' });
  const motion = screen.getByRole('button', { name: 'Motion effects' });
  await user.click(theme);
  await user.click(screen.getByRole('button', { name: 'Dark' }));
  expect(document.documentElement.dataset.theme).toBe('dark');
  expect(localStorage.getItem('paper-theme')).toBe('dark');
  const blocked = vi
    .spyOn(Storage.prototype, 'setItem')
    .mockImplementation(() => {
      throw new Error('blocked');
    });
  try {
    await user.click(motion);
    expect(motion).toHaveAttribute('aria-pressed', 'false');
    await user.click(motion);
    expect(motion).toHaveAttribute('aria-pressed', 'true');
    await user.click(theme);
    await user.click(screen.getByRole('button', { name: 'Auto' }));
    expect(theme).toHaveAttribute('title', 'Color theme: auto');
  } finally {
    blocked.mockRestore();
  }
});
it('renders a usable system preference before hydration', () => {
  const html = renderToString(<Preferences />);
  expect(html).toContain('aria-pressed="true"');
  expect(html).toContain('title="Color theme: auto"');
});
