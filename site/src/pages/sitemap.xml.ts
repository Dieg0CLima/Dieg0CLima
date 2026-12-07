import type { APIRoute } from 'astro';
import { allWork } from '../lib/work';
import { LOCALES, HTML_LANG, DEFAULT_LOCALE, localePath } from '../i18n/config';

// every page in every language, each with its hreflang alternates
export const GET: APIRoute = async ({ site }) => {
  const paths = ['/', '/work/', ...(await allWork(DEFAULT_LOCALE)).map((w) => `/work/${w.data.slug}/`)];
  const abs = (l: (typeof LOCALES)[number], p: string) => new URL(localePath(l, p), site).href;
  const urls = paths.flatMap((p) =>
    LOCALES.map((l) => {
      const alts = LOCALES.map((a) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[a]}" href="${abs(a, p)}"/>`).join('\n');
      return `  <url>\n    <loc>${abs(l, p)}</loc>\n${alts}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(DEFAULT_LOCALE, p)}"/>\n  </url>`;
    }),
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
