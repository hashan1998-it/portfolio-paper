export function nextWindow(times, now) {
  const recent = times.filter((t) => t > now - 86400000);
  if (recent.length >= 50 || recent.filter((t) => t > now - 900000).length >= 5)
    return null;
  return [...recent, now];
}
export async function authorize(request, env, verify = fetch) {
  const url = new URL(request.url);
  const headers = request.headers;
  if (
    env.CONTACT_DELIVERY !== 'enabled' ||
    !env.TURNSTILE_SECRET ||
    !env.CONTACT_ORIGIN
  )
    return 503;
  if (
    url.pathname !== '/contact/send' ||
    url.origin !== env.CONTACT_ORIGIN ||
    headers.get('origin') !== env.CONTACT_ORIGIN
  )
    return 403;
  if (
    headers.has('content-encoding') ||
    headers.get('content-type') !== 'application/json'
  )
    return 415;
  if (Number(headers.get('content-length')) > 32768) return 413;
  const token = headers.get('x-turnstile-token');
  if (!token || token.length > 2048) return 403;
  try {
    const response = await verify(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET,
          response: token,
        }),
        signal: AbortSignal.timeout(3000),
        redirect: 'error',
      },
    );
    if (!response.ok) return 503;
    const result = await response.json();
    return result.success === true &&
      result.action === 'contact' &&
      result.hostname === url.hostname
      ? 200
      : 403;
  } catch {
    return 503;
  }
}
export function reserveWindow(state, form, id, now) {
  const times = nextWindow(state.times ?? [], now);
  const leases = (state.leases ?? []).filter((lease) => lease.until > now);
  if (!times || leases.some((lease) => lease.form === form)) return null;
  return { times, leases: [...leases, { form, id, until: now + 30000 }] };
}
