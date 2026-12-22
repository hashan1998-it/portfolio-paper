const base = process.env.HEALTH_ORIGIN || 'http://127.0.0.1:43872';
const url = new URL(base);
if (
  url.origin !== base ||
  (url.protocol !== 'https:' &&
    !(
      url.protocol === 'http:' &&
      ['localhost', '127.0.0.1'].includes(url.hostname)
    ))
)
  throw Error('Expected a bare HTTPS origin or local test server');
for (const path of [
  '/',
  '/resume',
  '/about',
  '/projects',
  '/projects/panthiya',
  '/projects/numcheck',
  '/contact',
  '/privacy',
  '/icon.svg',
  '/robots.txt',
  '/sitemap.xml',
  '/opengraph-image',
]) {
  const r = await fetch(base + path, {
    signal: AbortSignal.timeout(10000),
    redirect: 'error',
  });
  if (!r.ok || !(await r.arrayBuffer()).byteLength)
    throw Error('Unavailable ' + path);
  if (path === '/' && r.headers.get('x-content-type-options') !== 'nosniff')
    throw Error('Missing application headers');
  console.log(path, r.status);
}
