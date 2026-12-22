import { PageShell } from '@/shared/ui/page-shell';
import { seo } from '../seo';
export const metadata = seo(
  '/privacy',
  'Privacy — Hashan Sooriyage',
  'How I handle contact details, site preferences and external links.',
);
export default function Privacy() {
  return (
    <PageShell current="/privacy">
      <article className="folio">
        <h1>
          Privacy<em>.</em>
        </h1>
        <section>
          <h2>Getting in touch</h2>
          <p>
            The form sends your name, email, inquiry type, message and optional
            company to this site for validation. Please leave out sensitive
            details. The application does not keep a message database.
          </p>
          {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && (
            <p>
              Cloudflare Turnstile checks browser signals to prevent spam. The
              rate limiter uses a random form ID for up to 30 seconds and stores
              submission times for up to 24 hours without message content or
              contact details. You can email me directly instead.
            </p>
          )}
          <p>
            {process.env.CONTACT_DELIVERY === 'enabled'
              ? 'Resend processes inquiries for delivery to my inbox.'
              : 'Email delivery from the form is disabled in this preview.'}{' '}
            If you email me directly, your mail provider and Gmail process the
            message. I use it to reply and retain correspondence while the
            conversation requires it.
          </p>
        </section>
        <section>
          <h2>On your device</h2>
          <p>
            Your browser can remember your theme and motion choices. Clear site
            data to reset them. Local diagnostics count interactions and errors
            in memory for the current page. These counts contain no form fields
            and are not sent to an analytics provider.
          </p>
        </section>
        <section>
          <h2>External links</h2>
          <p>
            When you follow links to GitHub, LinkedIn or the Panthiya demo,
            those services receive your request and apply their own privacy
            practices.
          </p>
        </section>
        <section>
          <h2>Questions or removal requests</h2>
          <a href="mailto:hashansooriyage@gmail.com">Email Hashan Sooriyage</a>
        </section>
      </article>
    </PageShell>
  );
}
