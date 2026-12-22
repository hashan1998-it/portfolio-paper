// Symbol IDs in public/skills.svg.
export const icons = {
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  React: 'react',
  'Next.js': 'nextdotjs',
  'React Native': 'react',
  HTML5: 'html5',
  CSS3: 'css',
  'Tailwind CSS': 'tailwindcss',
  Redux: 'redux',
  'Redux Toolkit': 'redux',
  Zustand: 'paw-print',
  'TanStack Query': 'reactquery',
  'Apollo Client': 'apollographql',
  SWR: 'swr',
  'React Hook Form': 'reacthookform',
  'Node.js': 'nodedotjs',
  'Express.js': 'express',
  REST: 'arrow-left-right',
  GraphQL: 'graphql',
  PostgreSQL: 'postgresql',
  MongoDB: 'mongodb',
  Supabase: 'supabase',
  Vitest: 'vitest',
  'React Testing Library': 'testinglibrary',
  Playwright: 'drama',
  'axe-core': 'accessibility',
  Git: 'git',
  GitHub: 'github',
  'GitHub Actions': 'githubactions',
  Docker: 'docker',
  Cloudflare: 'cloudflare',
  Vercel: 'vercel',
  Bitbucket: 'bitbucket',
  Figma: 'figma',
  Jira: 'jira',
  Postman: 'postman',
  'VS Code': 'braces',
  'Claude Code': 'claudecode',
  Claude: 'claude',
  ChatGPT: 'messages-square',
  Codex: 'terminal',
} as const;

export type Technology = keyof typeof icons | 'REST APIs';
export function TechnologyLabel({ skill }: { skill: Technology }) {
  const id = icons[skill === 'REST APIs' ? 'REST' : skill];
  return (
    <>
      <svg
        fill="currentColor"
        aria-hidden="true"
        width="22"
        height="22"
        viewBox="0 0 24 24"
      >
        <use href={'/skills.svg#' + id} />
      </svg>
      {skill}
    </>
  );
}
