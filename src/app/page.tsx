import { seo } from './seo';
export const metadata = seo(
  '/',
  'Hashan Sooriyage — Frontend and Full-Stack Engineer',
  'Explore my engineering experience, technical skills and selected projects.',
);
import { Projects } from '@/features/projects';
import { Skills } from '@/features/skills';
import { Education } from '@/features/education';
import { Experience } from '@/features/experience';
import { About } from '@/features/about';
import { Hero } from '@/features/hero';
import { PageShell } from '@/shared/ui/page-shell';
export default function HomePage() {
  return (
    <PageShell current="/">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Hashan Sooriyage',
            jobTitle: 'Associate Software Engineer',
            sameAs: [
              'https://github.com/hashan1998-it',
              'https://www.linkedin.com/in/hashan-sooriyage/',
            ],
          }),
        }}
      />
      <Hero />
      <About />
      <Experience />
      <Education />
      <Skills />
      <Projects />
    </PageShell>
  );
}
