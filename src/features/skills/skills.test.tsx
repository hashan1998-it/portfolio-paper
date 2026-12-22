// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { it, expect } from 'vitest';
import { Skills } from './index';

it('US-006 and US-007 show all skills, filter, reveal evidence and reset', async () => {
  const user = userEvent.setup();
  const { container } = render(<Skills />);
  expect(container.querySelectorAll('li svg[aria-hidden="true"]')).toHaveLength(
    41,
  );
  expect(container).not.toHaveTextContent(/[+−]/);
  const all = screen.getByRole('button', { name: 'All' });
  expect(all).toHaveAttribute('aria-pressed', 'true');
  for (const name of ['Redux', 'Redux Toolkit', 'Zustand'])
    expect(screen.getByText(name)).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Frontend' }));
  expect(screen.queryByText('Redux')).toBeNull();
  await user.click(screen.getByRole('button', { name: 'React' }));
  expect(screen.getByText(/Panthiya/)).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'React' }));
  expect(screen.queryByText(/Panthiya/)).toBeNull();
  await user.click(all);
  expect(screen.getByText('Zustand')).toBeVisible();
});
