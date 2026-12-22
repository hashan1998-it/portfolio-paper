'use client';
import Script from 'next/script';
import { useRef, useState } from 'react';
import { validate, categories, fields, type Inquiry } from './inquiry';
const labels = {
  name: 'Name',
  email: 'Email',
  company: 'Company (optional)',
  category: 'Inquiry type',
  message: 'Message',
  website: 'Leave empty',
};
const hints = {
  name: 'Enter your name (up to 100 characters).',
  email: 'Enter a valid email address.',
  company: 'Use at most 150 characters.',
  category: 'Choose an inquiry type.',
  message: 'Write between 10 and 3,000 characters.',
  website: 'Leave this field empty.',
};
function Challenge({ siteKey }: { siteKey: string }) {
  const host = useRef<HTMLDivElement>(null);
  return (
    <>
      <div ref={host} className="challenge" />
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => {
          const api = (
            window as Window & {
              turnstile?: {
                render: (
                  node: HTMLElement,
                  options: Record<string, string>,
                ) => void;
              };
            }
          ).turnstile;
          if (api && host.current && !host.current.hasChildNodes())
            api.render(host.current, {
              sitekey: siteKey,
              action: 'contact',
              size: 'flexible',
            });
        }}
      />
    </>
  );
}
export function Form({
  siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
}: {
  siteKey?: string;
}) {
  const instance = useRef('');
  const [attempt, restart] = useState(0);
  const [errors, setErrors] = useState<(keyof Inquiry)[]>([]);
  const [status, setStatus] = useState('');
  const busy = useRef(false);
  return (
    <form
      noValidate
      method="post"
      onSubmit={(e) => {
        e.preventDefault();
        if (busy.current) return;
        const form = e.currentTarget;
        const values = new FormData(form);
        const data = Object.fromEntries(
          fields.map((key) => [key, values.get(key)]),
        ) as Inquiry;
        const issues = validate(data);
        setErrors(issues);
        if (issues[0]) {
          setStatus('Check the highlighted fields.');
          form
            .querySelector<HTMLElement>('[name="' + issues[0] + '"]')
            ?.focus();
          return;
        }
        const token = values.get('cf-turnstile-response');
        if (siteKey && !token) {
          setStatus('Please complete the security check or email me directly.');
          return;
        }
        if (siteKey) instance.current ||= crypto.randomUUID();
        busy.current = true;
        setStatus('Sending…');
        void (async () => {
          let code: number;
          try {
            code = (
              await fetch('/contact/send', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  ...(siteKey && typeof token === 'string'
                    ? {
                        'X-Turnstile-Token': token,
                        'X-Form-Instance': instance.current,
                      }
                    : {}),
                },
                body: JSON.stringify(data),
                signal: AbortSignal.timeout(9000),
              })
            ).status;
          } catch {
            code = 504;
          } finally {
            busy.current = false;
            if (siteKey) restart((count) => count + 1);
          }
          if (code === 202) {
            form.reset();
            window.dispatchEvent(new Event('inquiry-accepted'));
          }
          setStatus(
            code === 202
              ? 'Your inquiry was accepted for delivery.'
              : code === 504
                ? 'Delivery is uncertain. Please check by email before resending.'
                : code === 429
                  ? 'Too many attempts. Try again later or email me directly.'
                  : 'Delivery is unavailable. Please email me directly.',
          );
        })();
      }}
    >
      {' '}
      <fieldset disabled={status === 'Sending…'}>
        {fields.map((key) => {
          const props = {
            name: key,
            id: key,
            required: key !== 'company' && key !== 'website',
            'aria-invalid': errors.includes(key),
            'aria-describedby': errors.includes(key)
              ? key + '-error'
              : undefined,
          };
          return (
            <div key={key} hidden={key === 'website'}>
              <label htmlFor={key}>{labels[key]}</label>
              {key === 'category' ? (
                <select {...props}>
                  <option value="">Choose a topic</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c.charAt(0) + c.slice(1).toLowerCase()}
                    </option>
                  ))}
                </select>
              ) : key === 'message' ? (
                <textarea {...props} rows={5} maxLength={3000} />
              ) : (
                <input
                  {...props}
                  type={key === 'email' ? 'email' : 'text'}
                  maxLength={
                    key === 'name' ? 100 : key === 'company' ? 150 : 254
                  }
                />
              )}
              {errors.includes(key) && (
                <span id={key + '-error'}>{hints[key]}</span>
              )}
            </div>
          );
        })}
        {siteKey && <Challenge siteKey={siteKey} key={attempt} />}
        <button>Send inquiry</button>
      </fieldset>
      {status && (
        <p
          role={
            status.startsWith('Your') || status === 'Sending…'
              ? 'status'
              : 'alert'
          }
        >
          <span
            key={status}
            className="inquiry-feedback"
            data-sending={status === 'Sending…'}
          >
            {status}
          </span>
        </p>
      )}
    </form>
  );
}
