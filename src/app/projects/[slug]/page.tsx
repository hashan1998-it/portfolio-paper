import { seo } from '../../seo';
import { featured, CaseStudy } from '@/features/projects';
import { PageShell } from '@/shared/ui/page-shell';
import { notFound } from 'next/navigation';
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return featured.map(({ slug }) => ({ slug }));
}
async function resolveProject({ params }: Props) {
  const { slug } = await params;
  return featured.find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const project = await resolveProject(props);
  return seo(
    '/projects/' + project.slug,
    project.name + ' — Engineering case study | Hashan Sooriyage',
    project.summary,
  );
}
export default async function Page(props: Props) {
  return (
    <PageShell current="/projects">
      <CaseStudy project={await resolveProject(props)} />
    </PageShell>
  );
}
