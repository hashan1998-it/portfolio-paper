import { origin } from './seo';
import { featured } from '@/features/projects';
export default function sitemap() {
  const base = origin;
  if (!base) return [];
  return [
    '/',
    '/about',
    '/projects',
    '/resume',
    '/contact',
    '/privacy',
    ...featured.map((p) => '/projects/' + p.slug),
  ].map((path) => ({ url: base + path }));
}
