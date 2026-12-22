'use client';
import { useState } from 'react';
import { TechnologyLabel } from '@/shared/ui/technology-label';

const categories = {
  Languages: ['JavaScript', 'TypeScript'],
  Frontend: [
    'React',
    'Next.js',
    'React Native',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
  ],
  'State & Data': [
    'Redux',
    'Redux Toolkit',
    'Zustand',
    'TanStack Query',
    'Apollo Client',
    'SWR',
    'React Hook Form',
  ],
  'Backend & APIs': ['Node.js', 'Express.js', 'REST', 'GraphQL'],
  Databases: ['PostgreSQL', 'MongoDB', 'Supabase'],
  Testing: ['Vitest', 'React Testing Library', 'Playwright', 'axe-core'],
  'Tools & Infrastructure': [
    'Git',
    'GitHub',
    'GitHub Actions',
    'Docker',
    'Cloudflare',
    'Vercel',
    'Bitbucket',
  ],
  'Design & Collaboration': ['Figma', 'Jira', 'Postman', 'VS Code'],
  'AI-assisted Development': ['Claude Code', 'Claude', 'ChatGPT', 'Codex'],
} as const;
type Skill = (typeof categories)[keyof typeof categories][number];
const projects =
  'I used Next.js, TypeScript and Supabase for Panthiya and the ongoing NumCheck project.';
const cms =
  'At Affno Asia Pacific, I built REST endpoints with Node.js and Express.js for a custom content management system.';
const evidence: Partial<Record<Skill, string>> = {
  React:
    'I built React interfaces for Seedbyte’s restaurant ordering system and Affno’s banking website. In Panthiya, I used React Server Components to stream student records.',
  'React Native':
    'At Seedbyte, I delivered features and fixed production issues in the restaurant mobile app.',
  'Tailwind CSS':
    'I styled responsive interfaces for the restaurant ordering system and the banking website.',
  'Next.js': projects,
  TypeScript: projects,
  Supabase: projects,
  PostgreSQL:
    'In Panthiya, I used PostgreSQL row-level security to restrict access to student records.',
  'Node.js': cms,
  'Express.js': cms,
  REST: cms,
  GraphQL:
    'At Seedbyte, I connected reusable restaurant interfaces to GraphQL services.',
};

export function Skills() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<Skill | null>(null);
  return (
    <section className="skills" aria-labelledby="skills">
      <h2 id="skills" tabIndex={-1}>
        Technical <em>skills.</em>
      </h2>
      <div className="skill-filters" role="group" aria-label="Filter skills">
        {['All', ...Object.keys(categories)].map((name) => (
          <button
            key={name}
            aria-pressed={filter === name}
            onClick={() => {
              setFilter(name);
              setSelected(null);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div key={filter} className="skill-grid">
        {Object.entries(categories).map(([category, items]) => {
          if (filter !== 'All' && category !== filter) return null;
          return (
            <div className="skill-group" key={category}>
              <h3>{category}</h3>
              <ul role="list">
                {items.map((skill) => (
                  <li key={skill}>
                    {evidence[skill] ? (
                      <button
                        aria-expanded={selected === skill}
                        onClick={() => {
                          setSelected(selected === skill ? null : skill);
                        }}
                      >
                        <TechnologyLabel skill={skill} />
                      </button>
                    ) : (
                      <TechnologyLabel skill={skill} />
                    )}
                  </li>
                ))}
              </ul>
              {selected && items.some((item) => item === selected) && (
                <p role="status">{evidence[selected]}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
