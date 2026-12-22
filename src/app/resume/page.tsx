import { seo } from '../seo';
export const metadata = seo(
  '/resume',
  'Résumés — Hashan Sooriyage',
  'View or download my Frontend and Full-Stack Engineer résumés.',
);
import { PageShell } from '@/shared/ui/page-shell';

export default function Resume() {
  return (
    <PageShell current="/resume">
      <div className="folio">
        <h1>
          My <em>résumés.</em>
        </h1>
        {['Frontend', 'Full_Stack'].map((role) => {
          const path = '/resumes/Hashan_Sooriyage_' + role + '_Engineer.pdf';
          const title = role.replace('_', '-') + ' Engineer';
          return (
            <section key={role}>
              <h2>{title}</h2>
              <div className="actions">
                <a
                  href={path}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={'View PDF for ' + title + ' in a new tab'}
                >
                  View PDF ↗
                </a>
                <a
                  href={path}
                  download
                  aria-label={'Download ' + title + ' résumé'}
                >
                  Download PDF <span aria-hidden="true">↓</span>
                </a>
              </div>
            </section>
          );
        })}
        <p>
          Trouble opening a PDF?{' '}
          <a href="mailto:hashansooriyage@gmail.com">Email me for a copy</a>.
        </p>
      </div>
    </PageShell>
  );
}
