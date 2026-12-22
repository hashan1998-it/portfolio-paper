import { it, expect } from 'vitest';
import { deliver, validate, createGate } from './inquiry';
const example = {
  name: 'Ada',
  email: 'ada@example.com',
  company: '',
  category: 'GENERAL',
  message: 'Hello there.',
  website: '',
};
it('rejects invalid fields and bots', () => {
  expect(
    validate({
      ...example,
      name: ' ',
      email: 'bad',
      message: 'x',
      category: 'other',
      company: 'x'.repeat(151),
    }),
  ).toHaveLength(5);
  expect(validate({ ...example, website: 'spam' }).length).toBeGreaterThan(0);
});
it('requires provider confirmation', async () => {
  expect(
    await deliver(example, () => Promise.resolve(new Response('{}'))),
  ).toBe('uncertain');
  expect(
    await deliver(example, () =>
      Promise.resolve(Response.json({ id: 'test' })),
    ),
  ).toBe('accepted');
  expect(
    await deliver(example, () =>
      Promise.resolve(new Response(null, { status: 400 })),
    ),
  ).toBe('failed');
  expect(await deliver(example, () => Promise.reject(new Error()))).toBe(
    'uncertain',
  );
});
it('limits requests in a rolling window', () => {
  const gate = createGate();
  for (let i = 0; i < 5; i++) expect(gate(1)).toBe(true);
  expect(gate(2)).toBe(false);
  expect(gate(900002)).toBe(true);
});
import { handle } from './route-handler';
import { vi } from 'vitest';
it('checks origin, byte limit, validation and provider state', async () => {
  const request = (body: string, origin = 'https://local.test') =>
    handle(
      new Request('https://local.test/contact/send', {
        method: 'POST',
        headers: { origin, 'content-type': 'application/json' },
        body,
      }),
    );
  vi.stubEnv('CONTACT_DELIVERY', 'off');
  try {
    for (const [raw, status] of [
      ['{', 400],
      ['{}', 400],
      ['x'.repeat(32769), 413],
      [JSON.stringify({ ...example, name: '' }), 422],
      [JSON.stringify(example), 503],
    ] as const)
      expect((await request(raw)).status).toBe(status);
    expect((await request('{}', 'https://other.test')).status).toBe(403);
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(Response.json({ id: 'mock' }))),
    );
    vi.stubEnv('CONTACT_DELIVERY', 'enabled');
    vi.stubEnv('RESEND_API_KEY', 'test');
    vi.stubEnv('CONTACT_FROM', 'owner@example.com');
    expect((await request(JSON.stringify(example))).status).toBe(202);
  } finally {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  }
});
it('refuses compressed inquiry bodies before parsing', async () => {
  const request = new Request('https://local.test/contact/send', {
    method: 'POST',
    headers: {
      origin: 'https://local.test',
      'content-type': 'application/json',
      'content-encoding': 'gzip',
    },
    body: '{}',
  });
  expect((await handle(request)).status).toBe(415);
});
