import fs from 'node:fs/promises';
import path from 'node:path';

const origin = 'https://agensipekerjaanhatiwaja.com';
const outputRoot = path.join(process.cwd(), 'public', 'reference', 'live-zh');

const paths = [
  '/zh',
  '/zh/how-to-find-the-right-maid',
  '/zh/how-to-apply-check-out-memo2',
  '/zh/how-to-manage-maid',
  '/zh/what-to-do-when-maid-runaway1',
  '/zh/maid-biodata1',
  '/zh/contact-us1',
  '/zh/our-services',
  '/zh/faq1',
  '/zh/about-us1',
  '/zh/page-zZSmq6',
  '/zh/blog',
  '/zh/how-to-find-reliable-maid-agency',
  '/zh/newBlogPost-zvNbZf',
];

const localFolderForPath = (pagePath) => pagePath.replace(/^\//, '').replaceAll('/', '__');

const localizeHtml = (html) =>
  html
    .replaceAll('href="/_astro', `href="${origin}/_astro`)
    .replaceAll('src="/_astro', `src="${origin}/_astro`)
    .replaceAll('href="/assets', `href="${origin}/assets`)
    .replaceAll('src="/assets', `src="${origin}/assets`);

await fs.mkdir(outputRoot, { recursive: true });

for (const pagePath of paths) {
  const response = await fetch(`${origin}${pagePath}`);
  if (!response.ok) {
    throw new Error(`Failed to capture ${pagePath}: ${response.status} ${response.statusText}`);
  }

  const html = localizeHtml(await response.text());
  const outputDir = path.join(outputRoot, localFolderForPath(pagePath));
  await fs.mkdir(outputDir, { recursive: true });
  await fs.writeFile(path.join(outputDir, 'index.html'), html, 'utf8');
  console.log(`Captured ${pagePath}`);
}
