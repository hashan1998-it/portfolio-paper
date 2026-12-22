type Project = {
  name: string;
  slug: string;
  sections: [string, string][];
  summary: string;
  contribution: string;
  technologies: ('Next.js' | 'TypeScript' | 'Supabase' | 'PostgreSQL')[];
  demo?: string;
  preview: { src: string; alt: string; width: number; height: number };
};
export const featured: Project[] = [
  {
    name: 'Panthiya',
    slug: 'panthiya',
    sections: [
      [
        'One class, two views',
        'A tutor needs to see who has paid across a whole class. A student needs a much narrower view. I built the bilingual interface around those two tasks, from the monthly fee table to the student portal.',
      ],
      [
        'Where access is decided',
        'I validated submissions in Next.js Server Actions with Zod. In Supabase, PostgreSQL row-level security limits the records each student can read. This adds policies to maintain, but a missing filter in a screen cannot by itself expose another student’s records.',
      ],
      [
        'Loading the register',
        'I used React Server Components and Suspense to stream student records. The surrounding page can appear while the list loads. That makes the loading state part of the design, especially when an empty class and a pending request look similar.',
      ],
      [
        'Testing and takeaways',
        'I used Playwright and axe-core to check accessibility. The key design lesson was to treat the class register and the student view as separate access patterns, even when they draw on the same records.',
      ],
    ],
    summary:
      'A bilingual workspace for tutors to manage classes, attendance and fees.',
    contribution:
      'I built the student portal and used PostgreSQL row-level security so students can see only their own attendance and payment records.',
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
    demo: 'https://panthiya-dev.vercel.app/',
    preview: {
      src: '/projects/panthiya.png',
      width: 1280,
      height: 800,
      alt: 'Panthiya fees screen showing monthly totals, filters and payment status by student.',
    },
  },
  {
    name: 'NumCheck',
    slug: 'numcheck',
    sections: [
      [
        'An unfamiliar call',
        'After receiving suspicious calls, I struggled to find useful results for individual numbers online. I started NumCheck to help people in Sri Lanka check community reports before calling back.',
      ],
      [
        'What a search result means',
        'I built the Next.js lookup form with input validation. A number with no evidence stays unverified. A number that people have reported as safe gets a separate label, so an empty history never reads as a recommendation.',
      ],
      [
        'Weighing reports',
        'I implemented weighted scoring in place of a simple count. That gives reports different influence, but makes the result harder to explain. The interface uses plain-language labels and keeps reporter identities private.',
      ],
      [
        'Testing and next steps',
        'I added database tests for reporting rules and abuse controls in Supabase. NumCheck is still under development. The design challenge is to communicate what people have reported while keeping uncertainty visible.',
      ],
    ],
    summary:
      'A community lookup tool for checking unfamiliar Sri Lankan phone numbers before calling back.',
    contribution:
      'I built the search interface and weighted report scoring. The results distinguish unverified numbers from those people have reported as safe.',
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
    preview: {
      src: '/projects/numcheck.png',
      width: 1100,
      height: 545,
      alt: 'NumCheck search screen with a phone number field and Check button.',
    },
  },
];
