import Image from 'next/image';
import Link from 'next/link';
import { TechnologyLabel } from '@/shared/ui/technology-label';
import { featured } from './data';

export function CaseStudy({ project }: { project: (typeof featured)[number] }) {
  const {
    name,
    slug,
    summary,
    contribution,
    preview,
    technologies,
    sections,
    demo,
  } = project;
  const index = featured.indexOf(project);
  return (
    <article className="study">
      <header>
        <p className="project-meta">
          Case study 0{index + 1} / Personal project · Solo developer
          {!demo && ' · Under development'}
        </p>
        <h1>
          {name}
          <em>.</em>
        </h1>
        <p>{summary}</p>
        <ul role="list">
          {technologies.map((skill) => (
            <li key={skill}>
              <TechnologyLabel skill={skill} />
            </li>
          ))}
        </ul>
      </header>
      <Image {...preview} alt={preview.alt} loading="eager" unoptimized />
      <p className="study-lead">{contribution}</p>
      {sections.map(([title, body], i) => (
        <section key={title}>
          <h2>
            <span aria-hidden="true">0{i + 1} / </span>
            {title}
          </h2>
          <div>
            <p>{body}</p>
            {slug === 'panthiya' && i === 0 && (
              <Image
                src="/projects/timetable.png"
                alt="Weekly class timetable in Sinhala using the dark theme"
                width={1280}
                height={800}
                unoptimized
              />
            )}
          </div>
        </section>
      ))}
      <div className="project-links">
        {demo && (
          <a target="_blank" rel="noopener noreferrer" href={demo}>
            Live demo <span aria-hidden="true">↗</span>
          </a>
        )}
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={'https://github.com/hashan1998-it/' + name}
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
      <nav aria-label="Case studies" className="project-links">
        <Link href="/#projects">Back to projects</Link>
        {featured.map((other, j) =>
          j === index ? null : (
            <Link key={other.slug} href={'/projects/' + other.slug}>
              {j < index ? '← Previous project' : 'Next project →'} ·{' '}
              {other.name}
            </Link>
          ),
        )}
      </nav>
    </article>
  );
}
