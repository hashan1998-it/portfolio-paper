import './contact.css';
import { seo } from '../seo';
export const metadata = seo(
  '/contact',
  'Contact — Hashan Sooriyage',
  'Discuss engineering roles and collaborations.',
);
import { PageShell } from '@/shared/ui/page-shell';
import { Form } from './form';
import Link from 'next/link';

export default function Contact() {
  return (
    <PageShell current="/contact">
      <div className="folio">
        <h1>
          Get in <em>touch.</em>
        </h1>
        <p>Tell me about the role or project you have in mind.</p>
        <p>
          <a href="mailto:hashansooriyage@gmail.com">
            hashansooriyage@gmail.com
          </a>
        </p>
        {process.env.CONTACT_DELIVERY !== 'enabled' && (
          <p>
            Form delivery is off in this preview. Please use email to reach me.
          </p>
        )}
        <p>
          I use your details to respond to your inquiry.{' '}
          <Link href="/privacy">Privacy information</Link>
        </p>
        <Form />
        <noscript>
          Please use the email link above with JavaScript disabled.
        </noscript>
      </div>
    </PageShell>
  );
}
