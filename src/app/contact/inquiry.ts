export const categories = [
  'EMPLOYMENT',
  'FREELANCE',
  'COLLABORATION',
  'GENERAL',
];
export const fields = [
  'name',
  'email',
  'company',
  'category',
  'message',
  'website',
] as const;
export type Inquiry = Record<(typeof fields)[number], string>;
export function validate(data: Inquiry) {
  const errors: (keyof Inquiry)[] = [];
  if (!data.name.trim() || data.name.length > 100) errors.push('name');
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(data.email) ||
    data.email.length > 254
  )
    errors.push('email');
  if (data.company.length > 150) errors.push('company');
  if (!categories.includes(data.category)) errors.push('category');
  if (data.message.trim().length < 10 || data.message.length > 3000)
    errors.push('message');
  if (data.website) errors.push('website');
  return errors;
}
export function createGate() {
  let recent: number[] = [];
  return (now: number) => {
    recent = recent.filter((time) => now - time < 900000);
    if (recent.length >= 5) return false;
    recent.push(now);
    return true;
  };
}
export async function deliver(
  data: Inquiry,
  send: (data: Inquiry) => Promise<Response>,
) {
  try {
    const r = await send(data);
    if (!r.ok) return r.status >= 500 ? 'uncertain' : 'failed';
    const body: unknown = await r.json();
    return body &&
      typeof body === 'object' &&
      'id' in body &&
      typeof body.id === 'string' &&
      body.id.trim()
      ? 'accepted'
      : 'uncertain';
  } catch {
    return 'uncertain';
  }
}
