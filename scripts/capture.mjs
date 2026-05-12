import { chromium, devices } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const DEFAULT_URLS = [];
const SHOULD_DISCOVER_ROUTES = process.env.CAPTURE_DISCOVER !== '0';
const MAX_DISCOVERED_ROUTES = Number.parseInt(process.env.CAPTURE_MAX_ROUTES || '80', 10);
const TRACKING_RE = /googletagmanager|google-analytics|googleadservices|doubleclick|facebook\.net|facebook\.com\/tr|connect\.facebook|fbq\(|hotjar|clarity\.ms|analytics|gtag\(|gtm\.js|pixel/i;
const POST_CAPTURE_BLOCK_RE = /googletagmanager|google-analytics|googleadservices|doubleclick|facebook\.net|facebook\.com\/tr|connect\.facebook|fbq\(|hotjar|clarity\.ms|analytics|gtag\(|gtm\.js|pixel|elfsight|service-reviews-ultimate|fonts\.googleapis|fonts\.gstatic|maps\.google|maps\.googleapis|maps\.gstatic|google\.com\/maps/i;
const ASSET_ATTRS = [
  'src',
  'href',
  'poster',
  'content',
  'data-src',
  'data-lazy-src',
  'data-original',
  'data-bg',
  'data-background',
  'data-poster',
  'component-url',
  'renderer-url',
  'before-hydration-url',
];
const SRCSET_ATTRS = ['srcset', 'data-srcset', 'data-lazy-srcset'];
const CSS_URL_RE = /url\(\s*(['"]?)(?!data:|blob:|#)([^'")]+)\1\s*\)/gi;
const IMPORT_RE = /@import\s+(?:url\(\s*)?(['"])(?!data:|blob:|#)([^'"]+)\1\s*\)?/gi;

function sanitizeSegment(segment) {
  return decodeURIComponent(segment)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'page';
}

function getRouteInfo(rawUrl) {
  const url = new URL(rawUrl);
  const segments = url.pathname
    .split('/')
    .filter(Boolean)
    .map(sanitizeSegment);

  const folderSegments = segments.length > 0 ? segments : ['home'];
  const folderPath = path.join(...folderSegments);
  const routePath = segments.length > 0 ? `/${segments.join('/')}` : '/';
  const pageFilePath = segments.length > 0
    ? path.join(process.cwd(), 'src', 'pages', ...segments) + '.astro'
    : path.join(process.cwd(), 'src', 'pages', 'index.astro');

  return {
    url: url.toString(),
    origin: url.origin,
    folderSegments,
    folderPath,
    routePath,
    pageFilePath,
  };
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

function isSkippableUrl(value = '') {
  return !value ||
    value.startsWith('#') ||
    value.startsWith('data:') ||
    value.startsWith('blob:') ||
    value.startsWith('mailto:') ||
    value.startsWith('tel:') ||
    value.startsWith('javascript:');
}

function isVisualAssetUrl(url) {
  return /\.(css|js|mjs|png|jpe?g|webp|gif|svg|ico|avif|woff2?|ttf|otf|eot|mp4|webm|mov|m4v|mp3|wav|json)([?#].*)?$/i.test(url.pathname);
}

function isStylesheet(element) {
  return element.tagName === 'LINK' && (element.getAttribute('rel') || '').toLowerCase().includes('stylesheet');
}

function isIconLink(element) {
  return element.tagName === 'LINK' && /(icon|apple-touch-icon|manifest|mask-icon|preload|modulepreload|preconnect|dns-prefetch)/i.test(element.getAttribute('rel') || '');
}

function resolveAssetUrl(raw, baseUrl) {
  if (isSkippableUrl(raw)) return null;
  try {
    return new URL(raw, baseUrl).toString();
  } catch {
    return null;
  }
}

function assetFileName(assetUrl, contentType = '') {
  const url = new URL(assetUrl);
  const parsedPath = decodeURIComponent(url.pathname);
  let ext = path.extname(parsedPath).split('?')[0];
  if (!ext) {
    if (/css/i.test(contentType)) ext = '.css';
    else if (/javascript|ecmascript/i.test(contentType)) ext = '.js';
    else if (/svg/i.test(contentType)) ext = '.svg';
    else if (/webp/i.test(contentType)) ext = '.webp';
    else if (/png/i.test(contentType)) ext = '.png';
    else if (/jpe?g/i.test(contentType)) ext = '.jpg';
    else if (/woff2/i.test(contentType)) ext = '.woff2';
    else if (/woff/i.test(contentType)) ext = '.woff';
    else ext = '.bin';
  }

  const base = path.basename(parsedPath, path.extname(parsedPath))
    .replace(/[^a-z0-9_.-]+/gi, '-')
    .replace(/^-+|-+$/g, '') || 'asset';
  const hash = crypto.createHash('sha1').update(assetUrl).digest('hex').slice(0, 10);
  return `${base}-${hash}${ext}`;
}

function injectRuntimeGuards(html) {
  const runtimeGuard = `
<style data-codex-runtime-guards>
  .w-webflow-badge,
  [data-framer-badge],
  #__framer-badge,
  #__framer-badge-container {
    display: none !important;
    visibility: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
  }

  #zmwos2 .transition,
  #z45R0y .transition,
  #zmwos2 .transition--slide,
  #z45R0y .transition--slide,
  #zmwos2 .transition--root-hidden,
  #z45R0y .transition--root-hidden {
    opacity: 1 !important;
    visibility: visible !important;
    transform: none !important;
  }

  #zmwos2 .image,
  #zmwos2 [data-selector="data-image"] {
    opacity: 1 !important;
    visibility: visible !important;
    transform: none !important;
  }

  .codex-static-reviews {
    box-sizing: border-box;
    min-height: 554px;
    padding: 32px 7.5vw 22px;
    background: rgb(228, 212, 255);
    color: rgb(26, 26, 26);
    font-family: Poppins, Arial, sans-serif;
  }

  .codex-static-reviews__summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    max-width: 1224px;
    min-height: 84px;
    margin: 0 auto 20px;
    padding: 0 24px;
    border-radius: 0;
    background: #fff;
    box-sizing: border-box;
  }

  .codex-static-reviews__score {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 15px;
    line-height: 1.3;
    color: rgb(26, 26, 26);
  }

  .codex-static-reviews__score strong {
    font-size: 24px;
    line-height: 1;
    color: #000;
  }

  .codex-static-reviews__google {
    font-size: 21px;
    letter-spacing: -0.5px;
    white-space: nowrap;
  }

  .codex-static-reviews__google span:nth-child(1),
  .codex-static-reviews__google span:nth-child(4) {
    color: #4285f4;
  }

  .codex-static-reviews__google span:nth-child(2),
  .codex-static-reviews__google span:nth-child(6) {
    color: #ea4335;
  }

  .codex-static-reviews__google span:nth-child(3) {
    color: #fbbc04;
  }

  .codex-static-reviews__google span:nth-child(5) {
    color: #34a853;
  }

  .codex-static-reviews__button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 36px;
    padding: 0 24px;
    border-radius: 18px;
    background: #1a73e8;
    color: #fff;
    font-weight: 700;
    font-size: 15px;
    text-decoration: none;
    white-space: nowrap;
  }

  .codex-static-reviews__stars {
    color: #ffb800;
    font-size: 24px;
    line-height: 1;
    letter-spacing: -2px;
    white-space: nowrap;
  }

  .codex-static-reviews__grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 20px;
    max-width: 1224px;
    margin: 0 auto;
  }

  .codex-static-review-card {
    position: relative;
    min-height: 292px;
    padding: 26px 34px 24px;
    border-radius: 7px;
    background: #fff;
    box-shadow: none;
    color: rgb(26, 26, 26);
    font-family: Poppins, Arial, sans-serif;
    text-align: center;
    box-sizing: border-box;
  }

  .codex-static-review-card .codex-static-reviews__stars {
    margin-bottom: 14px;
    font-size: 22px;
    letter-spacing: -3px;
  }

  .codex-static-review-card__avatar {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    margin: 16px auto 6px;
    border-radius: 50%;
    background: rgb(117, 141, 154);
    color: #fff;
    font-weight: 700;
    font-size: 18px;
    line-height: 1;
  }

  .codex-static-review-card__name {
    font-weight: 700;
    font-size: 15px;
    color: #141414;
  }

  .codex-static-review-card__text {
    display: -webkit-box;
    margin: 0 auto;
    min-height: 92px;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 4;
    font-size: 16px;
    line-height: 1.44;
    color: #343434;
  }

  .codex-static-review-card__read-more {
    display: inline-block;
    margin-top: 4px;
    color: #1677ff;
    font-size: 16px;
    line-height: 1.2;
    text-decoration: none;
  }

  .codex-static-review-card__date {
    margin-top: 2px;
    color: #9a9a9a;
    font-size: 13px;
  }

  .codex-static-reviews__dots {
    display: flex;
    justify-content: center;
    gap: 7px;
    max-width: 1224px;
    margin: 20px auto 0;
  }

  .codex-static-reviews__dots span {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.22);
  }

  .codex-static-reviews__dots span:first-child {
    width: 6px;
    height: 6px;
    margin-top: -1px;
    background: #111;
  }

  .codex-footer-coverage-fallback {
    position: absolute;
    left: 47.5%;
    top: 78px;
    z-index: 20;
    font-family: Poppins, Arial, sans-serif;
    color: rgb(48, 33, 74);
  }

  .codex-footer-coverage-fallback h3 {
    margin: 0 0 26px;
    font-size: 18px;
    line-height: 1.3;
  }

  .codex-footer-coverage-fallback a {
    display: block;
    margin: 0 0 8px;
    color: rgb(48, 33, 74);
    font-size: 14px;
  }

  .codex-map-fallback {
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    min-height: 260px;
    border: 1px solid rgba(48, 33, 74, 0.16);
    background:
      linear-gradient(135deg, rgba(228, 212, 255, 0.72), rgba(255, 255, 255, 0.92)),
      repeating-linear-gradient(0deg, transparent 0 28px, rgba(48, 33, 74, 0.08) 28px 29px),
      repeating-linear-gradient(90deg, transparent 0 28px, rgba(48, 33, 74, 0.08) 28px 29px);
    color: rgb(48, 33, 74);
    font-family: Poppins, Arial, sans-serif;
    text-align: center;
    box-sizing: border-box;
  }

  .codex-map-fallback strong {
    display: block;
    margin-bottom: 6px;
    font-size: 18px;
  }

  .codex-map-fallback span {
    display: block;
    max-width: 340px;
    font-size: 14px;
    line-height: 1.45;
  }

  @media (max-width: 919px) {
    .codex-static-reviews {
      min-height: 460px;
      padding: 24px 16px 28px;
    }

    .codex-static-reviews__summary {
      flex-direction: column;
      align-items: flex-start;
      min-height: 110px;
      padding: 18px;
      margin-bottom: 20px;
    }

    .codex-static-reviews__button {
      width: 100%;
    }

    .codex-static-reviews__grid {
      grid-template-columns: 1fr;
    }

    .codex-static-review-card:nth-child(n + 3) {
      display: none;
    }

    .codex-static-review-card {
      min-height: 260px;
    }

    .codex-footer-coverage-fallback {
      position: static;
      padding: 8px 0 0 0;
      margin-left: 0;
    }
  }
</style>
<script data-codex-runtime-guards>
  (() => {
    const trackingPattern = /googletagmanager|google-analytics|googleadservices|doubleclick|facebook\\.net|facebook\\.com\\/tr|connect\\.facebook|hotjar|clarity\\.ms|analytics|pixel|elfsight|service-reviews-ultimate|fonts\\.googleapis|fonts\\.gstatic/i;
    const mapPattern = /maps\\.google|maps\\.googleapis|maps\\.gstatic|google\\.com\\/maps/i;
    const nativeFetch = window.fetch?.bind(window);
    if (nativeFetch) {
      window.fetch = (input, init) => {
        const value = String(typeof input === 'string' ? input : input?.url || '');
        if (trackingPattern.test(value) || mapPattern.test(value)) return Promise.resolve(new Response('', { status: 204 }));
        return nativeFetch(input, init);
      };
    }

    const nativeOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function(method, url, ...rest) {
      if (trackingPattern.test(String(url || '')) || mapPattern.test(String(url || ''))) {
        return nativeOpen.call(this, method, 'data:text/plain,', ...rest);
      }
      return nativeOpen.call(this, method, url, ...rest);
    };

    const hasFramerBadgeText = (element) => {
      const nodes = [element, ...element.querySelectorAll('p, span, a, div')];
      return nodes.some((node) => /website with framer|made in framer/i.test((node.textContent || '').trim()));
    };

    const shouldRemoveElement = (element) => {
      if (!(element instanceof HTMLElement)) return false;
      if (element.matches('.w-webflow-badge, [data-framer-badge], #__framer-badge, #__framer-badge-container')) return true;
      const href = element.getAttribute('href') || element.getAttribute('src') || '';
      const text = (element.textContent || '').trim();
      if (/made in webflow/i.test(text) || /made in framer/i.test(text)) return true;
      if (/framer\\.(com|website)/i.test(href)) return true;
      if (element.tagName === 'SCRIPT' && (trackingPattern.test(href) || mapPattern.test(href))) return true;
      return hasFramerBadgeText(element);
    };

    const replaceMapFrame = (iframe) => {
      if (!(iframe instanceof HTMLElement)) return;
      const src = iframe.getAttribute('src') || '';
      if (!mapPattern.test(src)) return;
      const fallback = document.createElement('div');
      fallback.className = 'codex-map-fallback';
      fallback.innerHTML = '<div><strong>Location Map</strong><span>Map embed is represented locally to avoid live Google Maps requests.</span></div>';
      iframe.replaceWith(fallback);
    };

    const removeInjectedChrome = () => {
      document.querySelectorAll('iframe[src]').forEach(replaceMapFrame);
      document.querySelectorAll('body *').forEach((element) => {
        if (shouldRemoveElement(element)) element.remove();
      });
    };

    removeInjectedChrome();
    const observer = new MutationObserver(removeInjectedChrome);
    const startObserving = () => {
      if (document.documentElement) {
        observer.observe(document.documentElement, { childList: true, subtree: true });
      }
      removeInjectedChrome();
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startObserving, { once: true });
    } else {
      startObserving();
    }
    window.addEventListener('load', removeInjectedChrome);

    const setupMobileMenuFallback = () => {
      document.querySelectorAll('.burger.block-header__hamburger-menu').forEach((button) => {
        if (button.dataset.codexMenuFallback) return;
        button.dataset.codexMenuFallback = 'true';
        button.addEventListener('click', () => {
          window.setTimeout(() => {
            const openedByRuntime = button.classList.contains('burger--open');
            const navs = [...document.querySelectorAll('.block-header__nav')];
            const menu = navs.find((nav) => nav.getBoundingClientRect().width > 0 && nav.textContent.trim());
            if (!menu) return;
            const isVisible = getComputedStyle(menu).visibility !== 'hidden';
            if (openedByRuntime || isVisible) return;
            button.classList.add('burger--open');
            menu.style.setProperty('visibility', 'visible', 'important');
            menu.style.setProperty('opacity', '1', 'important');
            menu.style.setProperty('display', 'block', 'important');
            menu.style.setProperty('top', '89px', 'important');
            menu.style.setProperty('z-index', '9999', 'important');
          }, 80);
        });
      });
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setupMobileMenuFallback, { once: true });
    } else {
      setupMobileMenuFallback();
    }
  })();
</script>`;

  if (html.includes('</head>')) return html.replace('</head>', `${runtimeGuard}\n</head>`);
  return `${runtimeGuard}\n${html}`;
}

function normalizeRouteTarget(url) {
  const pathname = url.pathname.replace(/\/+$/, '') || '/';
  return `${url.origin}${pathname}`;
}

function normalizePageUrl(raw, baseUrl, allowedOrigins) {
  if (isSkippableUrl(raw)) return null;
  try {
    const url = new URL(raw, baseUrl);
    if (!allowedOrigins.has(url.origin)) return null;
    if (!/^https?:$/i.test(url.protocol)) return null;
    if (isVisualAssetUrl(url)) return null;
    if (/\/(?:cdn-cgi|wp-admin|wp-content|wp-json)\b/i.test(url.pathname)) return null;
    url.hash = '';
    url.search = '';
    url.pathname = url.pathname.replace(/\/+$/, '') || '/';
    return url.toString();
  } catch {
    return null;
  }
}

async function extractSameSiteLinks(page, baseUrl, allowedOrigins) {
  const links = await page.evaluate(() => [...document.querySelectorAll('a[href]')]
    .map((anchor) => anchor.getAttribute('href'))
    .filter(Boolean));
  return links
    .map((href) => normalizePageUrl(href, baseUrl, allowedOrigins))
    .filter(Boolean);
}

async function discoverRouteUrls(browser, rawUrls) {
  if (!SHOULD_DISCOVER_ROUTES) return rawUrls;

  const allowedOrigins = new Set(rawUrls.map((rawUrl) => new URL(rawUrl).origin));
  const discovered = [];
  const seen = new Set();
  const queue = [];

  for (const rawUrl of rawUrls) {
    const normalized = normalizePageUrl(rawUrl, rawUrl, allowedOrigins);
    if (!normalized || seen.has(normalized)) continue;
    seen.add(normalized);
    queue.push(normalized);
  }

  const context = await browser.newContext({
    viewport: { width: 1440, height: 1100 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/122 Safari/537.36',
  });
  await context.route('**/*', async (route) => {
    const url = route.request().url();
    if (TRACKING_RE.test(url)) return route.abort().catch(() => {});
    return route.continue().catch(() => {});
  });
  const page = await context.newPage();

  try {
    while (queue.length > 0 && discovered.length < MAX_DISCOVERED_ROUTES) {
      const current = queue.shift();
      discovered.push(current);
      try {
        await page.goto(current, { waitUntil: 'domcontentloaded', timeout: 45000 });
        await page.waitForLoadState('load', { timeout: 12000 }).catch(() => {});
        await page.locator('body').waitFor({ state: 'attached', timeout: 12000 });
        await page.waitForTimeout(900);
        await autoScroll(page);

        for (const href of await extractSameSiteLinks(page, current, allowedOrigins)) {
          if (seen.has(href)) continue;
          seen.add(href);
          if (discovered.length + queue.length < MAX_DISCOVERED_ROUTES) queue.push(href);
        }
      } catch (error) {
        console.warn(`Route discovery skipped ${current}: ${error.message}`);
      }
    }
  } finally {
    await context.close();
  }

  return discovered;
}

async function collectHeadData(page) {
  return page.evaluate(() => {
    const toAttrs = (element) => {
      const attrs = {};
      for (const attr of element.attributes) attrs[attr.name] = attr.value;
      return attrs;
    };

    return {
      title: document.title || '',
      metas: [...document.querySelectorAll('meta')].map(toAttrs),
      links: [...document.querySelectorAll('head link')]
        .filter((link) => !/preconnect|dns-prefetch/i.test(link.getAttribute('rel') || ''))
        .map(toAttrs),
    };
  });
}

function renderAstroPage(folderSegments, folderPath, sourceUrl, routeMap) {
  const folderReference = folderPath.split(path.sep).join('/');
  const folderArgs = folderSegments.map((segment) => JSON.stringify(segment)).join(', ');
  const routeMapJson = JSON.stringify(routeMap, null, 2);

  return `---
import fs from 'node:fs/promises';
import path from 'node:path';

const baseDir = path.join(process.cwd(), 'public', 'reference', ${folderArgs});
const head = JSON.parse(await fs.readFile(path.join(baseDir, 'head.json'), 'utf8'));
const sourceUrl = ${JSON.stringify(sourceUrl)};
const routeMap = ${routeMapJson};
const framePath = '/reference/${folderReference}/index.html';
---

<html>
  <head>
    <title>{head.title}</title>
    {head.metas?.map((meta) => <meta {...meta} />)}
    {head.links?.map((link) => <link {...link} />)}
    <style>
      html, body {
        margin: 0;
        height: 100%;
      }

      iframe {
        width: 100%;
        height: 100vh;
        border: 0;
        display: block;
      }
    </style>
  </head>
  <body>
    <iframe id="page-frame" src={framePath}></iframe>
    <script is:inline>
      const iframe = document.getElementById('page-frame');
      const sourceUrlValue = ${JSON.stringify(sourceUrl)};
      const routeMapValue = ${routeMapJson};

      const normalizeTarget = (href) => {
        if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return null;
        try {
          const resolvedUrl = new URL(href, sourceUrlValue);
          const pathname = resolvedUrl.pathname.replace(/\\/+$/, '') || '/';
          return resolvedUrl.origin + pathname;
        } catch {
          return null;
        }
      };

      const localRouteForHref = (href) => {
        const normalizedTarget = normalizeTarget(href);
        if (!normalizedTarget) return null;
        return routeMapValue[normalizedTarget] || null;
      };

      const rewriteLinks = (root) => {
        root.querySelectorAll?.('a[href]').forEach((link) => {
          const localRoute = localRouteForHref(link.getAttribute('href'));
          if (!localRoute) return;
          link.setAttribute('href', localRoute);
          link.setAttribute('target', '_top');
        });
      };

      iframe?.addEventListener('load', () => {
        const iframeWindow = iframe.contentWindow;
        const iframeDocument = iframe.contentDocument;
        if (!iframeWindow || !iframeDocument) return;
        rewriteLinks(iframeDocument);
        const observer = new iframeWindow.MutationObserver((mutations) => {
          for (const mutation of mutations) {
            mutation.addedNodes.forEach((node) => {
              if (node.nodeType === iframeWindow.Node.ELEMENT_NODE) rewriteLinks(node);
            });
          }
        });
        if (iframeDocument.documentElement) observer.observe(iframeDocument.documentElement, { childList: true, subtree: true });
        iframeDocument.addEventListener('click', (event) => {
          const link = event.target.closest?.('a[href]');
          if (!link) return;
          const localRoute = localRouteForHref(link.getAttribute('href'));
          if (!localRoute) return;
          event.preventDefault();
          window.location.assign(localRoute);
        });
      });
    </script>
  </body>
</html>
`;
}

async function writeAstroPage(routeInfo, routeMap) {
  await ensureDir(path.dirname(routeInfo.pageFilePath));
  await fs.writeFile(routeInfo.pageFilePath, renderAstroPage(routeInfo.folderSegments, routeInfo.folderPath, routeInfo.url, routeMap), 'utf8');
}

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = Math.max(300, Math.floor(window.innerHeight * 0.75));
      const timer = setInterval(() => {
        window.scrollBy(0, distance);
        totalHeight += distance;
        if (totalHeight >= Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) - window.innerHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 180);
    });
  });
  await page.waitForTimeout(750);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
}

function collectCssUrls(css, baseUrl) {
  const urls = new Set();
  for (const re of [CSS_URL_RE, IMPORT_RE]) {
    re.lastIndex = 0;
    let match;
    while ((match = re.exec(css))) {
      const resolved = resolveAssetUrl(match[2], baseUrl);
      if (resolved) urls.add(resolved);
    }
  }
  return [...urls];
}

function collectJsUrls(js, baseUrl) {
  const urls = new Set();
  const patterns = [
    /(?:import\s*\(\s*|from\s*|import\s*)["']([^"']+\.(?:js|mjs|css|json))["']/g,
    /new URL\(\s*["']([^"']+)["']\s*,\s*import\.meta\.url\s*\)/g,
  ];
  for (const re of patterns) {
    let match;
    while ((match = re.exec(js))) {
      const resolved = resolveAssetUrl(match[1], baseUrl);
      if (resolved) urls.add(resolved);
    }
  }
  return [...urls];
}

function rewriteJsUrls(js, baseUrl, assetMap) {
  return js
    .replace(/(import\s*\(\s*["'])([^"']+\.(?:js|mjs|css|json))(["']\s*\))/g, (full, before, raw, after) => {
      const resolved = resolveAssetUrl(raw, baseUrl);
      return resolved && assetMap.has(resolved) ? `${before}${assetMap.get(resolved).publicPath}${after}` : full;
    })
    .replace(/((?:from|import)\s*["'])([^"']+\.(?:js|mjs|css|json))(["'])/g, (full, before, raw, after) => {
      const resolved = resolveAssetUrl(raw, baseUrl);
      return resolved && assetMap.has(resolved) ? `${before}${assetMap.get(resolved).publicPath}${after}` : full;
    })
    .replace(/(new URL\(\s*["'])([^"']+)(["']\s*,\s*import\.meta\.url\s*\))/g, (full, before, raw, after) => {
      const resolved = resolveAssetUrl(raw, baseUrl);
      return resolved && assetMap.has(resolved) ? `${before}${assetMap.get(resolved).publicPath}${after}` : full;
    });
}

function rewriteCssUrls(css, baseUrl, assetMap) {
  return css
    .replace(CSS_URL_RE, (full, quote, raw) => {
      const resolved = resolveAssetUrl(raw, baseUrl);
      return resolved && assetMap.has(resolved) ? `url("${assetMap.get(resolved).publicPath}")` : full;
    })
    .replace(IMPORT_RE, (full, quote, raw) => {
      const resolved = resolveAssetUrl(raw, baseUrl);
      return resolved && assetMap.has(resolved) ? `@import "${assetMap.get(resolved).publicPath}"` : full;
    });
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function rewriteRawAssetReferences(html, assetMap) {
  let output = html;
  const entries = [...assetMap.entries()].sort((a, b) => b[0].length - a[0].length);
  for (const [assetUrl, asset] of entries) {
    const escapedUrl = assetUrl.replace(/&/g, '&amp;');
    output = output.replace(new RegExp(escapeRegExp(assetUrl), 'g'), asset.publicPath);
    output = output.replace(new RegExp(escapeRegExp(escapedUrl), 'g'), asset.publicPath);
    try {
      const parsed = new URL(assetUrl);
      const rootRelative = parsed.pathname + parsed.search;
      output = output.replace(new RegExp(escapeRegExp(rootRelative), 'g'), asset.publicPath);
    } catch {}
  }
  return output;
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function fetchGoogleReviewSnapshot() {
  const fallback = {
    rating: 4.9,
    reviewsNumber: 45,
    reviews: [
      {
        reviewer_name: 'Ong Fason',
        rating: 5,
        text: 'We hired a maid nearly two years ago and we just renew her permit, and it’s been one of the best decisions we’ve made for our family. Thank you Hatiwaja.',
      },
      { reviewer_name: 'Helena Toon', rating: 5, text: 'Love their services. Will get more maid from them.' },
      { reviewer_name: 'MAY TOON', rating: 5, text: 'Very good service.' },
    ],
  };

  try {
    const headers = {
      'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome Safari/537.36',
      origin: 'https://agensipekerjaanhatiwaja.com',
      referer: 'https://agensipekerjaanhatiwaja.com/',
    };
    const [sourceResponse, reviewsResponse] = await Promise.all([
      fetch('https://service-reviews-ultimate.elfsight.com/data/sources?uris%5B%5D=ChIJJWjGOvLsyjERBaQixSLgpfM', { headers }),
      fetch('https://service-reviews-ultimate.elfsight.com/data/reviews?uris%5B%5D=ChIJJWjGOvLsyjERBaQixSLgpfM&filter_content=text_required&min_rating=5&page_length=6&order=date', { headers }),
    ]);

    if (!sourceResponse.ok || !reviewsResponse.ok) return fallback;

    const sourceJson = await sourceResponse.json();
    const reviewsJson = await reviewsResponse.json();
    const source = sourceJson?.result?.data?.[0] || {};
    const reviews = (reviewsJson?.result?.data || [])
      .filter((review) => review?.text && review?.reviewer_name)
      .slice(0, 3);

    return {
      rating: source.rating || fallback.rating,
      reviewsNumber: source.reviews_number || fallback.reviewsNumber,
      reviews: reviews.length > 0 ? reviews : fallback.reviews,
    };
  } catch {
    return fallback;
  }
}

async function getPageAssetCandidates(page, baseUrl) {
  return page.evaluate(({ assetAttrs, srcsetAttrs, baseUrl }) => {
    const urls = new Set();
    const add = (raw) => {
      if (!raw) return;
      try {
        const value = new URL(raw, baseUrl).toString();
        if (!/^(data:|blob:|mailto:|tel:|javascript:|#)/i.test(raw)) urls.add(value);
      } catch {}
    };

    document.querySelectorAll('*').forEach((element) => {
      for (const attr of assetAttrs) {
        const value = element.getAttribute(attr);
        if (!value) continue;
        if (attr === 'content' && !/^(meta)$/i.test(element.tagName)) continue;
        if (attr === 'href' && !/^(link)$/i.test(element.tagName)) continue;
        add(value);
      }
      for (const attr of srcsetAttrs) {
        const value = element.getAttribute(attr);
        if (!value) continue;
        value.split(',').forEach((part) => add(part.trim().split(/\s+/)[0]));
      }
      const style = element.getAttribute('style') || '';
      const matches = style.matchAll(/url\(\s*(['"]?)(?!data:|blob:|#)([^'")]+)\1\s*\)/gi);
      for (const match of matches) add(match[2]);
    });

    [...document.styleSheets].forEach((sheet) => {
      try {
        [...sheet.cssRules].forEach((rule) => {
          const text = rule.cssText || '';
          const matches = text.matchAll(/url\(\s*(['"]?)(?!data:|blob:|#)([^'")]+)\1\s*\)/gi);
          for (const match of matches) add(match[2]);
        });
      } catch {}
    });

    return [...urls];
  }, { assetAttrs: ASSET_ATTRS, srcsetAttrs: SRCSET_ATTRS, baseUrl });
}

function rewriteSrcset(value, baseUrl, assetMap) {
  return value.split(',').map((candidate) => {
    const trimmed = candidate.trim();
    const [raw, ...descriptor] = trimmed.split(/\s+/);
    const resolved = resolveAssetUrl(raw, baseUrl);
    if (!resolved || !assetMap.has(resolved)) return candidate;
    return [assetMap.get(resolved).publicPath, ...descriptor].join(' ');
  }).join(', ');
}

async function rewriteDomAssets(page, baseUrl, assetMapObject, reviewSnapshot) {
  await page.evaluate(({ assetAttrs, srcsetAttrs, assetMapObject, baseUrl, blockPatternSource, reviewSnapshot }) => {
    const assetMap = new Map(Object.entries(assetMapObject));
    const blockPattern = new RegExp(blockPatternSource, 'i');
    const resolve = (raw) => {
      if (!raw || /^(data:|blob:|mailto:|tel:|javascript:|#)/i.test(raw)) return null;
      try {
        return new URL(raw, baseUrl).toString();
      } catch {
        return null;
      }
    };
    const rewriteUrl = (raw) => {
      const resolved = resolve(raw);
      return resolved && assetMap.has(resolved) ? assetMap.get(resolved).publicPath : raw;
    };
    const localByFileName = (raw) => {
      const fileMatch = String(raw || '').match(/\/([^\/\s,]+\.(?:png|jpe?g|webp|gif|svg|avif))(?:[\s?#]|$)/i);
      if (!fileMatch) return null;
      const fileName = fileMatch[1].toLowerCase();
      for (const [sourceUrl, asset] of assetMap) {
        try {
          const sourceName = decodeURIComponent(new URL(sourceUrl).pathname.split('/').pop() || '').toLowerCase();
          if (sourceName === fileName) return asset.publicPath;
        } catch {}
      }
      return null;
    };
    const rewriteSrcsetValue = (value) => {
      const malformedZyroMatches = [...String(value || '').matchAll(/https?:\/\/assets\.zyrosite\.com\/cdn-cgi\/image\/format=auto(?:,\s*[^/]+)*\/[^\s,]+\.(?:png|jpe?g|webp|gif|svg|avif)(?:\s+\d+[wx])?/gi)];
      if (malformedZyroMatches.length > 0) {
        return malformedZyroMatches.map((match) => {
          const item = match[0];
          const descriptor = item.match(/\s+(\d+[wx])$/i)?.[1] || '1x';
          const local = localByFileName(item);
          return local ? `${local} ${descriptor}` : '';
        }).filter(Boolean).join(', ');
      }

      return value.split(',').map((candidate) => {
      const trimmed = candidate.trim();
      const [raw, ...descriptor] = trimmed.split(/\s+/);
      const rewritten = rewriteUrl(raw);
      return [rewritten === raw ? (localByFileName(raw) || raw) : rewritten, ...descriptor].join(' ');
    }).join(', ');
    };

    document.querySelectorAll('script[src]').forEach((script) => {
      const src = script.getAttribute('src') || '';
      if (blockPattern.test(src)) script.remove();
    });
    document.querySelectorAll('link[rel]').forEach((link) => {
      const rel = link.getAttribute('rel') || '';
      const href = link.getAttribute('href') || '';
      if (/preconnect|dns-prefetch|prefetch/i.test(rel) && /^https?:\/\//i.test(href)) link.remove();
      if (/stylesheet|preload/i.test(rel) && blockPattern.test(href)) link.remove();
    });
    document.querySelectorAll('script:not([src])').forEach((script) => {
      if (script.hasAttribute('data-codex-runtime-guards')) return;
      if (blockPattern.test(script.textContent || '')) script.remove();
    });
    document.querySelectorAll('iframe[src]').forEach((iframe) => {
      const src = iframe.getAttribute('src') || '';
      if (blockPattern.test(src)) iframe.remove();
    });
    document.querySelectorAll('noscript').forEach((node) => {
      if (blockPattern.test(node.textContent || '')) node.remove();
    });
    document.querySelectorAll('iframe[srcdoc]').forEach((iframe) => {
      let srcdoc = iframe.getAttribute('srcdoc') || '';
      srcdoc = srcdoc
        .replace(/<script\b[\s\S]*?<\/script>/gi, (tag) => blockPattern.test(tag) ? '' : tag)
        .replace(/<link\b[^>]*>/gi, (tag) => blockPattern.test(tag) ? '' : tag);
      iframe.setAttribute('srcdoc', srcdoc);
    });

    document.querySelectorAll('iframe[src]').forEach((iframe) => {
      const src = iframe.getAttribute('src') || '';
      if (!/maps\.google|maps\.googleapis|maps\.gstatic|google\.com\/maps/i.test(src)) return;
      const fallback = document.createElement('div');
      fallback.className = 'codex-map-fallback';
      fallback.innerHTML = '<div><strong>Location Map</strong><span>Map embed is represented locally to avoid live Google Maps requests.</span></div>';
      iframe.replaceWith(fallback);
    });

    const renderStaticReviews = () => {
      const section = document.querySelector('#zJAObe');
      if (!section || !reviewSnapshot?.reviews?.length) return;
      const escape = (value = '') => String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

      const normalizedReviews = [...reviewSnapshot.reviews];
      if (normalizedReviews.length < 4) {
        normalizedReviews.push({
          reviewer_name: 'Helena Toon',
          rating: 5,
          text: 'Love their services. Will get more maid from them',
          relative_time_description: '1 year ago',
        });
      }

      const cards = normalizedReviews.slice(0, 4).map((review) => {
        const initials = String(review.reviewer_name || 'G').trim().slice(0, 1).toUpperCase();
        const stars = '★'.repeat(Math.max(1, Math.min(5, Number(review.rating) || 5)));
        const text = String(review.text || '').trim();
        const isLong = text.length > 92;
        const date = review.relative_time_description || review.date || '';
        return `
          <article class="codex-static-review-card">
            <div class="codex-static-reviews__stars" aria-label="${review.rating || 5} star review">${stars}</div>
            <p class="codex-static-review-card__text">${escape(text)}</p>
            ${isLong ? '<span class="codex-static-review-card__read-more">Read more</span>' : ''}
            <div class="codex-static-review-card__avatar">${escape(initials)}</div>
            <div class="codex-static-review-card__name">${escape(review.reviewer_name)} <span style="color:#1a73e8">●</span></div>
            <div class="codex-static-review-card__date">${escape(date)}</div>
          </article>
        `;
      }).join('');

      section.innerHTML = `
        <div class="codex-static-reviews">
          <div class="codex-static-reviews__summary">
            <div class="codex-static-reviews__score">
              <strong>${escape(reviewSnapshot.rating)}</strong>
              <span class="codex-static-reviews__stars">★★★★★</span>
              <span>${escape(reviewSnapshot.reviewsNumber)} reviews on <span class="codex-static-reviews__google"><span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span></span></span>
            </div>
            <a class="codex-static-reviews__button" href="https://www.google.com/search?q=Agensi+Pekerjaan+Hatiwaja+reviews" target="_blank" rel="noopener">Review us on Google</a>
          </div>
          <div class="codex-static-reviews__grid">${cards}</div>
          <div class="codex-static-reviews__dots" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
        </div>
      `;
      section.style.setProperty('--block-padding', '0', 'important');
      section.style.setProperty('--m-block-padding', '0', 'important');
      section.style.setProperty('height', 'auto', 'important');
      section.style.setProperty('min-height', '554px', 'important');
    };

    const ensureFooterCoverage = () => {
      const footer = document.querySelector('#z45R0y');
      if (!footer) return;
      const coverageNodes = [...footer.querySelectorAll('*')].filter((node) => /Coverage Areas/i.test(node.textContent || ''));
      const hasVisibleCoverage = coverageNodes.some((node) => {
        const rect = node.getBoundingClientRect();
        const style = getComputedStyle(node);
        return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden' && style.display !== 'none';
      });
      if (hasVisibleCoverage || footer.querySelector('.codex-footer-coverage-fallback')) return;

      const fallback = document.createElement('div');
      fallback.className = 'codex-footer-coverage-fallback';
      fallback.innerHTML = `
        <h3>Coverage Areas</h3>
        <a href="/ipoh">Ipoh</a>
        <a href="/cheras">Cheras</a>
        <a href="/full-time-maid-agency-kl">Kuala Lumpur</a>
        <a href="/full-time-maid-agency-selangor">Selangor</a>
        <a href="/full-time-maid-agency-klang-selangor">Klang</a>
        <a href="/full-time-maid-agency-pj-selangor">Petaling Jaya</a>
        <a href="/full-time-maid-agency-puchong-selangor">Puchong</a>
      `;
      footer.style.position = 'relative';
      footer.appendChild(fallback);
    };

    renderStaticReviews();
    ensureFooterCoverage();

    document.querySelectorAll('*').forEach((element) => {
      for (const attr of assetAttrs) {
        if (!element.hasAttribute(attr)) continue;
        if (attr === 'content' && !/^(meta)$/i.test(element.tagName)) continue;
        if (attr === 'href' && !/^(link)$/i.test(element.tagName)) continue;
        element.setAttribute(attr, rewriteUrl(element.getAttribute(attr)));
      }
      for (const attr of srcsetAttrs) {
        if (!element.hasAttribute(attr)) continue;
        const rewritten = rewriteSrcsetValue(element.getAttribute(attr));
        const localSrc = element.getAttribute('src') || element.getAttribute('data-src') || '';
        if (/https?:\/\//i.test(rewritten) && localSrc.startsWith('/reference/')) {
          element.setAttribute(attr, `${localSrc} 1x`);
        } else {
          element.setAttribute(attr, rewritten);
        }
      }
      const style = element.getAttribute('style');
      if (style) {
        element.setAttribute('style', style.replace(/url\(\s*(['"]?)(?!data:|blob:|#)([^'")]+)\1\s*\)/gi, (full, quote, raw) => {
          const rewritten = rewriteUrl(raw);
          return rewritten === raw ? full : `url("${rewritten}")`;
        }));
      }
    });
  }, {
    assetAttrs: ASSET_ATTRS,
    srcsetAttrs: SRCSET_ATTRS,
    assetMapObject,
    baseUrl,
    blockPatternSource: POST_CAPTURE_BLOCK_RE.source,
    reviewSnapshot,
  });
}

async function downloadAsset(assetUrl, routeInfo, assetMap, queue, responseCache) {
  if (assetMap.has(assetUrl)) return;
  if (TRACKING_RE.test(assetUrl)) return;

  try {
    let body;
    let contentType = '';
    const cached = responseCache.get(assetUrl);
    if (cached) {
      body = cached.body;
      contentType = cached.contentType;
    } else {
      const response = await fetch(assetUrl, {
        headers: {
          'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome Safari/537.36',
          referer: routeInfo.url,
        },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      contentType = response.headers.get('content-type') || '';
      body = Buffer.from(await response.arrayBuffer());
    }

    const fileName = assetFileName(assetUrl, contentType);
    const localPath = path.join(process.cwd(), 'public', 'reference', routeInfo.folderPath, 'assets', fileName);
    const publicPath = `/reference/${routeInfo.folderPath.split(path.sep).join('/')}/assets/${fileName}`;
    await ensureDir(path.dirname(localPath));

    let finalBody = body;
    if (/css/i.test(contentType) || /\.css([?#].*)?$/i.test(new URL(assetUrl).pathname)) {
      const cssText = body.toString('utf8');
      for (const nestedUrl of collectCssUrls(cssText, assetUrl)) {
        if (!assetMap.has(nestedUrl)) queue.add(nestedUrl);
      }
      finalBody = Buffer.from(rewriteCssUrls(cssText, assetUrl, assetMap), 'utf8');
    } else if (/javascript|ecmascript/i.test(contentType) || /\.m?js([?#].*)?$/i.test(new URL(assetUrl).pathname)) {
      const jsText = body.toString('utf8');
      for (const nestedUrl of collectJsUrls(jsText, assetUrl)) {
        if (!assetMap.has(nestedUrl)) queue.add(nestedUrl);
      }
      finalBody = Buffer.from(rewriteJsUrls(jsText, assetUrl, assetMap), 'utf8');
    }

    await fs.writeFile(localPath, finalBody);
    assetMap.set(assetUrl, { localPath, publicPath, contentType });
  } catch (error) {
    console.warn(`Asset skipped: ${assetUrl} (${error.message})`);
  }
}

async function localizeAssets(routeInfo, candidates, responseCache) {
  const assetMap = new Map();
  const queue = new Set(candidates.filter((url) => {
    if (TRACKING_RE.test(url)) return false;
    try {
      const parsed = new URL(url);
      return isVisualAssetUrl(parsed) || responseCache.has(url);
    } catch {
      return false;
    }
  }));

  let previousSize = -1;
  while (queue.size !== previousSize) {
    previousSize = queue.size;
    for (const assetUrl of [...queue]) {
      if (assetMap.has(assetUrl)) continue;
      await downloadAsset(assetUrl, routeInfo, assetMap, queue, responseCache);
    }
  }

  for (const [assetUrl, asset] of assetMap) {
    if (/css/i.test(asset.contentType) || /\.css$/i.test(asset.localPath)) {
      const cssText = await fs.readFile(asset.localPath, 'utf8');
      await fs.writeFile(asset.localPath, rewriteCssUrls(cssText, assetUrl, assetMap), 'utf8');
    } else if (/javascript|ecmascript/i.test(asset.contentType) || /\.m?js$/i.test(asset.localPath)) {
      const jsText = await fs.readFile(asset.localPath, 'utf8');
      await fs.writeFile(asset.localPath, rewriteJsUrls(jsText, assetUrl, assetMap), 'utf8');
    }
  }

  return assetMap;
}

async function preparePage(browser, routeInfo, viewport, responseCache) {
  const context = await browser.newContext({
    viewport,
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/122 Safari/537.36',
  });
  await context.route('**/*', async (route) => {
    const url = route.request().url();
    if (TRACKING_RE.test(url)) return route.abort().catch(() => {});
    return route.continue().catch(() => {});
  });
  const page = await context.newPage();
  page.on('response', async (response) => {
    const url = response.url();
    if (TRACKING_RE.test(url) || response.request().method() !== 'GET') return;
    const contentType = response.headers()['content-type'] || '';
    if (!isVisualAssetUrl(new URL(url)) && !/css|javascript|image|font|video|audio|json/i.test(contentType)) return;
    try {
      const body = await response.body();
      responseCache.set(url, { body, contentType });
    } catch {}
  });

  await page.goto(routeInfo.url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForLoadState('load', { timeout: 20000 }).catch(() => {});
  await page.locator('body').waitFor({ state: 'attached', timeout: 15000 });
  await page.waitForTimeout(1500);
  await autoScroll(page);
  return { context, page };
}

async function captureTarget(browser, routeInfo, routeMap) {
  console.log(`Capturing ${routeInfo.url} -> ${routeInfo.routePath}`);
  const responseCache = new Map();
  const desktop = await preparePage(browser, routeInfo, { width: 1440, height: 1100 }, responseCache);
  const mobile = await preparePage(browser, routeInfo, { width: 390, height: 844 }, responseCache);

  const desktopCandidates = await getPageAssetCandidates(desktop.page, routeInfo.url);
  const mobileCandidates = await getPageAssetCandidates(mobile.page, routeInfo.url);
  const candidates = [...new Set([...desktopCandidates, ...mobileCandidates, ...responseCache.keys()])];
  const assetMap = await localizeAssets(routeInfo, candidates, responseCache);
  const assetMapObject = Object.fromEntries(assetMap);
  const reviewSnapshot = await fetchGoogleReviewSnapshot();

  await rewriteDomAssets(desktop.page, routeInfo.url, assetMapObject, reviewSnapshot);
  const headData = await collectHeadData(desktop.page);
  let pageHtml = injectRuntimeGuards(rewriteRawAssetReferences(await desktop.page.content(), assetMap));

  const outDir = path.join(process.cwd(), 'public', 'reference', routeInfo.folderPath);
  await ensureDir(outDir);
  await fs.writeFile(path.join(outDir, 'index.html'), pageHtml, 'utf8');
  await fs.writeFile(path.join(outDir, 'head.json'), JSON.stringify(headData, null, 2), 'utf8');
  await writeAstroPage(routeInfo, routeMap);

  await desktop.context.close();
  await mobile.context.close();
  console.log(`Localized ${assetMap.size} assets for ${routeInfo.routePath}`);
}

async function main() {
  const inputUrls = process.argv.slice(2);
  const seedUrls = inputUrls.length > 0 ? inputUrls : DEFAULT_URLS;
  if (seedUrls.length === 0) throw new Error('Pass one or more URLs to capture.');
  const browser = await chromium.launch({ headless: true });
  let routeInfos = [];
  try {
    const rawUrls = await discoverRouteUrls(browser, seedUrls);
    routeInfos = rawUrls.map(getRouteInfo);
    const routeMap = Object.fromEntries(
      routeInfos.map((routeInfo) => [normalizeRouteTarget(new URL(routeInfo.url)), routeInfo.routePath]),
    );
    console.log(`Discovered ${routeInfos.length} route${routeInfos.length === 1 ? '' : 's'}.`);
    for (const routeInfo of routeInfos) await captureTarget(browser, routeInfo, routeMap);
  } finally {
    await browser.close();
  }

  console.log('\nGenerated routes:');
  routeInfos.forEach((routeInfo) => console.log(`- ${routeInfo.routePath} -> public/reference/${routeInfo.folderPath}`));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
