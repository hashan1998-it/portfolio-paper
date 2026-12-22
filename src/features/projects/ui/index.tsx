import { featured } from './data';
import Link from 'next/link';
import Image from 'next/image';
import { TechnologyLabel } from '@/shared/ui/technology-label';

export function Projects({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className="projects" aria-labelledby="projects">
      <h2 id="projects" tabIndex={-1}>
        Selected <em>work.</em>
      </h2>
      {featured.map(
        (
          { slug, name, summary, contribution, technologies, demo, preview },
          index,
        ) => (
          <article key={name} aria-labelledby={name}>
            <div>
              <p className="project-meta">
                0{index + 1} / Personal project{!demo && ' · Under development'}
              </p>
              <h3 id={name}>{name}</h3>
              <p>{summary}</p>
              <p className="contribution">{contribution}</p>
              <ul role="list">
                {technologies.map((skill) => (
                  <li key={skill}>
                    <TechnologyLabel skill={skill} />
                  </li>
                ))}
              </ul>
              <div className="project-links">
                <Link
                  href={'/projects/' + slug}
                  aria-label={'Read case study for ' + name}
                >
                  Read case study <span aria-hidden="true">↗</span>
                </Link>
                {demo && (
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={demo}
                    aria-label={
                      'Live demo of ' + name + ' (opens in a new tab)'
                    }
                  >
                    Live demo <span aria-hidden="true">↗</span>
                  </a>
                )}
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={'https://github.com/hashan1998-it/' + name}
                  aria-label={name + ' on GitHub (opens in a new tab)'}
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="project-preview">
              <Image
                preload={standalone && index === 0}
                {...preview}
                alt={preview.alt}
                unoptimized
              />
            </div>
          </article>
        ),
      )}
    </section>
  );
}
