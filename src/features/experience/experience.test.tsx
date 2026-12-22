// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Experience } from './index';

it('US-004 shows current employment first and keeps dates and evidence with each role', () => {
  const { container } = render(<Experience />);
  expect(
    container.querySelectorAll('.technology svg[aria-hidden="true"]'),
  ).toHaveLength(12);
  const roles = screen.getAllByRole('article');
  expect(roles).toHaveLength(2);
  expect(roles[0]).toHaveTextContent('July 2025 – Present');
  expect(roles[0]).toHaveTextContent('Associate Software Engineer');
  expect(roles[0]).toHaveTextContent('Seedbyte');
  expect(roles[0]).toHaveTextContent('Apollo Client');
  expect(roles[1]).toHaveTextContent('January 2024 – January 2025');
  expect(roles[1]).toHaveTextContent('Software Engineer Intern');
  expect(roles[1]).toHaveTextContent('Affno Asia Pacific');
  expect(roles[1]).toHaveTextContent('80+');
  expect(roles[1]).toHaveTextContent('Express.js');
  expect(screen.queryAllByRole('link')).toHaveLength(0);
});
