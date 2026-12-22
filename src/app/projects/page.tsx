import { seo } from '../seo';
export const metadata = seo(
  '/projects',
  'Projects — Hashan Sooriyage',
  'Explore Panthiya and NumCheck.',
);
import { PageShell } from '@/shared/ui/page-shell';
import { Projects } from '@/features/projects';

export default function Listing() {
  return (
    <PageShell current="/projects">
      <h1 className="sr-only">Engineering projects</h1>
      <Projects standalone />
    </PageShell>
  );
}
