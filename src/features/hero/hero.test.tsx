// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Hero } from './index';

it('renders the approved professional identity and introduction', () => {
  const { container } = render(<Hero />);
  expect(
    screen.getByRole('heading', { level: 1, name: 'Hashan Sooriyage' }),
  ).toBeVisible();
  expect(container).toHaveTextContent(
    'Frontend Engineer / Full-Stack Engineer',
  );
  expect(container).toHaveTextContent(
    /Simple on the surface\.\s*Solid underneath\./,
  );
  expect(container).toHaveTextContent(
    'I build accessible interfaces and reliable web applications, bringing thoughtful design and maintainable engineering together.',
  );
});
