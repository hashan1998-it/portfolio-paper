import { origin } from './seo';
export default function robots() {
  return {
    rules: origin
      ? { userAgent: '*', allow: '/', disallow: '/contact/send' }
      : { userAgent: '*', disallow: '/' },
    sitemap: origin ? origin + '/sitemap.xml' : undefined,
  };
}
