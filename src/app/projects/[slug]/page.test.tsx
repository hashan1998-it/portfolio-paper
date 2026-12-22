// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { CaseStudy, featured } from '@/features/projects';
import { generateMetadata, generateStaticParams } from './page';

it('US-010 generates only the approved case studies', async () => {
  expect(generateStaticParams()).toEqual([
    { slug: 'panthiya' },
    { slug: 'numcheck' },
  ]);
  await expect(
    generateMetadata({ params: Promise.resolve({ slug: 'draft' }) }),
  ).rejects.toThrow();
});
for (const project of featured) {
  it(
    'presents the responsibilities, decisions and navigation for ' +
      project.name,
    async () => {
      const metadata = await generateMetadata({
        params: Promise.resolve({ slug: project.slug }),
      });
      expect(metadata.title).toContain(project.name);
      expect(metadata.description).toBe(project.summary);
      const view = render(<CaseStudy project={project} />);
      expect(view.getByRole('heading', { level: 1 })).toHaveTextContent(
        project.name,
      );
      expect(view.getByText(project.contribution)).toBeVisible();
      expect(view.getAllByRole('heading', { level: 2 })).toHaveLength(4);
      expect(
        view.getByRole('link', { name: 'Back to projects' }),
      ).toHaveAttribute('href', '/#projects');
      expect(view.getAllByRole('img')).toHaveLength(
        project.slug === 'panthiya' ? 2 : 1,
      );
      view.unmount();
    },
  );
}
