// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { it, expect } from 'vitest';
import AboutPage from './page';
import HomePage from '../page';

it('US-003 AC-018 presents the same approved biography on both routes', () => {
  const { rerender } = render(<HomePage />);
  const bio = screen.getByRole('region', { name: 'About me' });
  expect(bio).toHaveTextContent(
    "I'm Hashan Sooriyage, a Frontend and Full-Stack Engineer",
  );
  expect(bio).toHaveTextContent('AI-assisted workflows with human oversight');
  expect(bio).toHaveTextContent('engineers enjoy maintaining.');
  const text = bio.textContent;
  rerender(<AboutPage />);
  expect(screen.getByRole('region', { name: 'About me' }).textContent).toBe(
    text,
  );
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    'Thoughtful design.',
  );
});
it('returns focus to the mobile menu on Escape', () => {
  render(<AboutPage />);
  const trigger = screen.getByText('Menu');
  fireEvent.click(trigger);
  fireEvent.keyDown(trigger, { key: 'Escape' });
  expect(trigger).toHaveFocus();
});
