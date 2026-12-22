import test from 'node:test';
import assert from 'node:assert/strict';
import { authorize, nextWindow } from './gate.mjs';
const origin = 'https://example.workers.dev';
const settings = {
  CONTACT_ORIGIN: origin,
  CONTACT_DELIVERY: 'enabled',
  TURNSTILE_SECRET: 'mock',
};
const request = (extra = {}) =>
  new Request(origin + '/contact/send', {
    method: 'POST',
    headers: {
      origin,
      'content-type': 'application/json',
      'x-turnstile-token': 'test',
      ...extra,
    },
  });
test('rolling limits expire and cap verified submissions', () => {
  const now = 999999999;
  assert.equal(nextWindow(Array(5).fill(now), now), null);
  assert.deepEqual(nextWindow([now - 86400000], now), [now]);
  assert.equal(nextWindow(Array(50).fill(now - 3600000), now), null);
});
test('only verified contact submissions reach the shared limiter', async () => {
  const good = () =>
    Response.json({
      success: true,
      action: 'contact',
      hostname: 'example.workers.dev',
    });
  assert.equal(await authorize(request(), settings, good), 200);
  for (const [extra, status] of [
    [{ origin: 'https://other.example' }, 403],
    [{ 'content-encoding': 'gzip' }, 415],
    [{ 'content-length': '32769' }, 413],
    [{ 'x-turnstile-token': '' }, 403],
  ])
    assert.equal(await authorize(request(extra), settings, good), status);
  assert.equal(await authorize(request(), {}, good), 503);
  assert.equal(
    await authorize(request(), settings, () =>
      Response.json({
        success: true,
        hostname: 'other.example',
        action: 'contact',
      }),
    ),
    403,
  );
  assert.equal(
    await authorize(request(), settings, () => {
      throw Error();
    }),
    503,
  );
});
import { reserveWindow } from './gate.mjs';
test('concurrent requests for the same form are refused until release or expiry', () => {
  const first = reserveWindow({}, 'form', 'a', 100);
  assert.equal(reserveWindow(first, 'form', 'b', 200), null);
  assert.ok(reserveWindow(first, 'other', 'b', 200));
  assert.ok(reserveWindow(first, 'form', 'b', 30100));
});
