import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const port = Number.parseInt(process.env.PORT ?? '80', 10);
const root = fileURLToPath(new URL('../dist/', import.meta.url));

const send = (res, status, body, contentType = 'text/plain; charset=utf-8') => {
  res.writeHead(status, { 'Content-Type': contentType });
  res.end(body);
};

createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? '127.0.0.1'}`);

  if (url.pathname === '/sitemap.xml') {
    try {
      const sitemap = await readFile(join(root, 'sitemap.xml'), 'utf8');
      send(res, 200, sitemap, 'application/xml; charset=utf-8');
    } catch (error) {
      send(res, 500, `Unable to read sitemap.xml: ${error.message}`);
    }
    return;
  }

  res.writeHead(302, { Location: '/sitemap.xml' });
  res.end();
}).listen(port, '127.0.0.1', () => {
  console.log(`Local sitemap available at http://127.0.0.1${port === 80 ? '' : `:${port}`}/sitemap.xml`);
});
