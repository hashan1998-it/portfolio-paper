// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render, screen, within } from '@testing-library/react';
import { it, expect } from 'vitest';
import { Projects } from './index';
it('US-008 and US-009 show the two featured projects with only available resources', () => {
  render(<Projects />);
  const cards = screen.getAllByRole('article');
  expect(cards).toHaveLength(2);
  for (const name of ['Panthiya', 'NumCheck']) {
    const card = within(screen.getByRole('article', { name }));
    expect(card.getByText(/Personal project/)).toBeVisible();
    expect(card.getByRole('link', { name: /Read case study/ })).toHaveAttribute(
      'href',
      '/projects/' + name.toLowerCase(),
    );
    expect(card.getByText('Supabase')).toBeVisible();
    expect(card.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/hashan1998-it/' + name,
    );
  }
  expect(screen.getByRole('link', { name: /Live demo/ })).toHaveAttribute(
    'href',
    'https://panthiya-dev.vercel.app/',
  );
  expect(cards[1]).toHaveTextContent('Under development');
  const links = screen.getAllByRole('link', { name: /GitHub|Live demo/ });
  expect(links).toHaveLength(3);
  for (const link of links) {
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }
});
