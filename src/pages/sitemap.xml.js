import { sitemapPaths, siteOrigin } from '../site-routes.mjs';

export const prerender = true;

const lastmod = '2026-03-18T03:20:18.000Z';

const alternatePairs = [
  ['/', '/zh'],
  ['/tips-to-find-the-correct-maid-agency', '/zh/how-to-find-the-right-maid'],
  ['/how-to-apply-check-out-memo', '/zh/how-to-apply-check-out-memo2'],
  ['/how-to-manage-domestic-maids', '/zh/how-to-manage-maid'],
  ['/what-to-do-when-your-maid-run-away', '/zh/what-to-do-when-maid-runaway1'],
  ['/maid-biodata', '/zh/maid-biodata1'],
  ['/contact-us', '/zh/contact-us1'],
  ['/services', '/zh/our-services'],
  ['/faq', '/zh/faq1'],
  ['/about-us', '/zh/about-us1'],
];

const alternateByPath = new Map(
  alternatePairs.flatMap(([enPath, zhPath]) => [
    [enPath, { enPath, zhPath }],
    [zhPath, { enPath, zhPath }],
  ]),
);

const escapeXml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

const absoluteUrl = (path) => `${siteOrigin}${path === '/' ? '' : path}`;

export function GET() {
  const urls = sitemapPaths
    .map((path) => {
      const loc = absoluteUrl(path);
      const priority = path === '/' || path === '/zh' ? '1.0' : '0.5';
      const alternates = alternateByPath.get(path);
      const alternateTags = alternates
        ? [
            `<xhtml:link rel="alternate" hreflang="en" href="${escapeXml(absoluteUrl(alternates.enPath))}"></xhtml:link>`,
            `<xhtml:link rel="alternate" hreflang="zh" href="${escapeXml(absoluteUrl(alternates.zhPath))}"></xhtml:link>`,
          ].join('')
        : '';

      return `<url><loc>${escapeXml(loc)}</loc>${alternateTags}<lastmod>${lastmod}</lastmod><priority>${priority}</priority></url>`;
    })
    .join('');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls}</urlset>`, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
