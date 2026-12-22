// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import Resume from './resume/page';
import Privacy from './privacy/page';
import Contact from './contact/page';
import Listing from './projects/page';
for (const Page of [Resume, Privacy, Contact, Listing]) {
  it('renders ' + Page.name + ' with reachable navigation', () => {
    const view = render(<Page />);
    expect(view.getByRole('heading', { level: 1 })).toBeVisible();
    expect(view.getByRole('contentinfo')).toHaveTextContent('LinkedIn');
    if (Page === Resume)
      expect(view.container.querySelectorAll('a[download]')).toHaveLength(2);
    view.unmount();
  });
}
it('enumerates only published URLs for a configured origin', async () => {
  vi.stubEnv('SITE_ORIGIN', 'https://portfolio.example');
  try {
    vi.resetModules();
    const { default: sitemap } = await import('./sitemap');
    const { default: robots } = await import('./robots');
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain('https://portfolio.example/projects/panthiya');
    expect(urls).toHaveLength(8);
    expect(robots().sitemap).toBe('https://portfolio.example/sitemap.xml');
    const { seo } = await import('./seo');
    expect(seo('/resume', 'Title', 'Summary').alternates?.canonical).toBe(
      'https://portfolio.example/resume',
    );
  } finally {
    vi.unstubAllEnvs();
    vi.resetModules();
  }
});
