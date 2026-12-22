const site = process.env.SITE_ORIGIN;
export const origin =
  site && /^https:\/\/[a-z0-9.-]+$/i.test(site) ? site : undefined;
export function seo(path: string, title: string, description: string) {
  return {
    title,
    description,
    robots: origin ? undefined : { index: false, follow: false },
    alternates: origin ? { canonical: origin + path } : undefined,
    openGraph: {
      title,
      description,
      url: origin ? origin + path : undefined,
      images: origin ? [origin + '/opengraph-image'] : undefined,
    },
    twitter: { card: 'summary_large_image' as const, title, description },
  };
}
