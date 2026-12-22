// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import HomePage from '@/app/page';
import RootLayout from '@/app/layout';
it('identifies the portfolio owner in the main landmark', () => {
  render(
    <RootLayout>
      <HomePage />
    </RootLayout>,
    { container: document },
  );
  expect(document.documentElement.lang).toBe('en');
  expect(screen.getByRole('main')).toContainElement(
    screen.getByRole('heading', { level: 1, name: 'Hashan Sooriyage' }),
  );
});
