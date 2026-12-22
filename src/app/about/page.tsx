import { seo } from '../seo';
export const metadata = seo(
  '/about',
  'About — Hashan Sooriyage',
  'My background building accessible web and mobile applications.',
);
import { About } from '@/features/about';
import { PageShell } from '@/shared/ui/page-shell';

export default function AboutPage() {
  return (
    <PageShell current="/about">
      <About standalone />
    </PageShell>
  );
}
