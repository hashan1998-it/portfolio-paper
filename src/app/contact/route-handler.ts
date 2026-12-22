import { createGate, deliver, fields, validate, type Inquiry } from './inquiry';
const allow = createGate();
export async function handle(request: Request) {
  const origin = request.headers.get('origin');
  if (
    origin !== (process.env.CONTACT_ORIGIN ?? new URL(request.url).origin) ||
    request.headers.get('content-type') !== 'application/json'
  )
    return new Response(null, { status: 403 });
  if (request.headers.has('content-encoding'))
    return new Response(null, { status: 415 });
  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });
  let input = '';
  const decoder = new TextDecoder();
  let size = 0;
  let part = await reader.read();
  while (!part.done) {
    size += part.value.length;
    if (size > 32768) {
      await reader.cancel();
      return new Response(null, { status: 413 });
    }
    input += decoder.decode(part.value, { stream: true });
    part = await reader.read();
  }
  let raw: unknown;
  try {
    raw = JSON.parse(input + decoder.decode());
  } catch {
    return new Response(null, { status: 400 });
  }
  if (
    !raw ||
    typeof raw !== 'object' ||
    !fields.every(
      (k) => typeof Object.getOwnPropertyDescriptor(raw, k)?.value === 'string',
    )
  )
    return new Response(null, { status: 400 });
  const data = raw as Inquiry;
  if (validate(data).length) return new Response(null, { status: 422 });
  if (!allow(Date.now())) return new Response(null, { status: 429 });
  const { CONTACT_FROM, RESEND_API_KEY, CONTACT_DELIVERY } = process.env;
  if (CONTACT_DELIVERY !== 'enabled' || !CONTACT_FROM || !RESEND_API_KEY)
    return new Response(null, { status: 503 });
  const result = await deliver(data, (d) =>
    fetch('https://api.resend.com/emails', {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(5000),
      headers: {
        Authorization: 'Bearer ' + RESEND_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: ['hashansooriyage@gmail.com'],
        reply_to: d.email,
        subject: 'Portfolio inquiry · ' + d.category,
        text: [d.name, d.company, d.message].join('\n\n'),
      }),
    }),
  );
  return new Response(null, {
    status: result === 'accepted' ? 202 : result === 'failed' ? 502 : 504,
  });
}
