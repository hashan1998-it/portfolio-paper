import { TechnologyLabel, type Technology } from '@/shared/ui/technology-label';

type Employment = {
  employer: string;
  title: string;
  start: string;
  end: string | null;
  context: string;
  contributions: string[];
  technologies: Technology[];
};

const jobs: Employment[] = [
  {
    employer: 'Seedbyte',
    title: 'Associate Software Engineer',
    start: 'July 2025',
    end: null,
    context: 'Full-time · Remote',
    contributions: [
      'Helped ship a restaurant point-of-sale system across the ordering app, management console, kitchen display and mobile app.',
      'Built reusable interfaces and connected them to GraphQL services.',
      'Delivered customer-requested features, fixed production issues and improved performance.',
    ],
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'React Native',
      'Apollo Client',
      'TanStack Query',
    ],
  },
  {
    employer: 'Affno Asia Pacific',
    title: 'Software Engineer Intern',
    start: 'January 2024',
    end: 'January 2025',
    context: 'Internship',
    contributions: [
      "Led frontend development for a commercial bank's public website.",
      'Delivered 80+ responsive screens and integrated REST APIs.',
      'Built backend endpoints for a custom content management system.',
    ],
    technologies: [
      'React',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'REST APIs',
    ],
  },
];

export function Experience() {
  return (
    <section className="experience timeline" aria-labelledby="experience">
      <h2 id="experience" tabIndex={-1}>
        Professional <em>experience.</em>
      </h2>
      <ol role="list">
        {jobs.map((job) => (
          <li key={job.employer}>
            <article>
              <p className="period">
                {job.start} – {job.end ?? 'Present'}
              </p>
              <div className="position">
                <h3>{job.title}</h3>
                <p className="employer">
                  {job.employer} <span>· {job.context}</span>
                </p>
                <ul>
                  {job.contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="technology">
                  {job.technologies.map((skill) => (
                    <span key={skill}>
                      <TechnologyLabel skill={skill} />
                    </span>
                  ))}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
