import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const ssrDir = path.resolve(rootDir, '.ssr');
const ssrOutFile = path.resolve(ssrDir, 'entry-server.mjs');

const rawBase = process.env.BASE_URL || '/';
const withLeading = rawBase.startsWith('/') ? rawBase : `/${rawBase}`;
const normalizedBase = withLeading.endsWith('/') ? withLeading : `${withLeading}/`;

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function buildSeoHeadTags(seo) {
  const safeJsonLd = JSON.stringify(seo.jsonLd).replaceAll('<', '\\u003c');
  return [
    `<title>${escapeHtmlAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(seo.siteName)}" />`,
    `<meta property="og:locale" content="${escapeHtmlAttr(seo.ogLocale)}" />`,
    `<meta property="og:locale:alternate" content="${escapeHtmlAttr(seo.ogLocaleAlternate)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`,
    `<script id="seo-jsonld" type="application/ld+json">${safeJsonLd}</script>`,
  ].join('\n    ');
}

function stripManagedSeoTags(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta\s+name="(?:description|robots|twitter:[^"]+)"[^>]*\/?>\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*\/?>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*\/?>\s*/gi, '')
    .replace(/<script\s+id="seo-jsonld"[^>]*>[\s\S]*?<\/script>\s*/gi, '');
}

function build404Html(basePath, siteUrl) {
  const safeBase = escapeHtmlAttr(basePath);
  const safeHome = escapeHtmlAttr(`${siteUrl}/`);
  return `<!doctype html>
<html dir="rtl" lang="he">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>העמוד לא נמצא | בר כהן פסיכותרפיה</title>
    <link rel="icon" type="image/svg+xml" href="${safeBase}icon.svg" />
    <script>
      (function () {
        var base = ${JSON.stringify(basePath)};
        var path = window.location.pathname;
        var hash = window.location.hash || '';
        if (hash && hash.length > 1) {
          var cleanHash = hash.replace(/^#\\/?/, '');
          try {
            window.sessionStorage.setItem('gh_spa_redirect', base + cleanHash + '/');
          } catch (e) {}
          window.location.replace(base);
          return;
        }
        var known = [
          'about', 'services', 'topics', 'anxiety', 'trauma',
          'depression', 'relationships', 'transitions', 'approach',
          'contact', 'privacy', 'accessibility'
        ];
        var rel = path.indexOf(base) === 0 ? path.slice(base.length) : path.replace(/^\\/+/, '');
        rel = rel.replace(/\\/+$/, '').replace(/\\/?index\\.html$/i, '');
        if (known.indexOf(rel) !== -1) {
          try {
            window.sessionStorage.setItem('gh_spa_redirect', base + rel + '/');
          } catch (e) {}
          window.location.replace(base + rel + '/');
        }
      })();
    </script>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        background: #f3ecdf;
        color: #29271f;
        font-family: "Heebo", "Inter", system-ui, sans-serif;
        text-align: center;
        padding: 24px;
      }
      main {
        max-width: 520px;
        background: #fcf8ef;
        border: 1px solid #d9cfbd;
        padding: 40px 32px;
        border-radius: 3px;
      }
      h1 {
        font-family: Georgia, "Times New Roman", serif;
        font-weight: 400;
        margin: 0 0 12px;
      }
      p {
        color: #625d51;
        margin: 0 0 24px;
        line-height: 1.7;
      }
      a {
        display: inline-block;
        background: #586b54;
        color: #fff;
        text-decoration: none;
        padding: 11px 22px;
        border-radius: 3px;
        font-weight: 500;
      }
      a:hover { background: #29271f; }
    </style>
  </head>
  <body>
    <main>
      <h1>העמוד שחיפשת לא נמצא</h1>
      <p>ייתכן שהכתובת השתנתה או הוקלדה בטעות. ניתן לחזור לדף הבית של הקליניקה.</p>
      <a href="${safeBase}">חזרה לדף הבית</a>
      <p style="margin: 18px 0 0; font-size: 13px;">
        <a href="${safeHome}" style="background: transparent; color: #586b54; padding: 0; text-decoration: underline;">
          ${safeHome}
        </a>
      </p>
    </main>
  </body>
</html>
`;
}

function buildSitemapXml(routes, getCanonicalUrl, getRouteSeo, lastmod) {
  const entries = routes.map((route) => {
    const seo = getRouteSeo(route, 'he');
    return `  <url>
    <loc>${escapeXml(getCanonicalUrl(route))}</loc>
    <lastmod>${escapeXml(lastmod)}</lastmod>
    <changefreq>${escapeXml(seo.changefreq)}</changefreq>
    <priority>${escapeXml(seo.priority)}</priority>
  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`;
}

async function run() {
  const templatePath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run `vite build` first.');
  }

  fs.mkdirSync(ssrDir, { recursive: true });

  const stubVirtualPwaPlugin = {
    name: 'stub-virtual-pwa-register',
    setup(build) {
      build.onResolve({ filter: /^virtual:pwa-register$/ }, () => ({
        path: 'virtual:pwa-register',
        namespace: 'stub-pwa',
      }));
      build.onLoad({ filter: /.*/, namespace: 'stub-pwa' }, () => ({
        contents: 'export function registerSW() { return () => Promise.resolve(); }',
        loader: 'js',
      }));
    },
  };

  await esbuild.build({
    entryPoints: [path.resolve(rootDir, 'src/entry-server.tsx')],
    outfile: ssrOutFile,
    bundle: true,
    packages: 'external',
    platform: 'node',
    format: 'esm',
    jsx: 'automatic',
    target: 'node20',
    define: {
      'import.meta.env.BASE_URL': JSON.stringify(normalizedBase),
      'import.meta.env.MODE': JSON.stringify('production'),
      'import.meta.env.PROD': 'true',
      'import.meta.env.DEV': 'false',
      'import.meta.env.SSR': 'true',
    },
    plugins: [stubVirtualPwaPlugin],
    logLevel: 'silent',
  });

  const ssrModule = await import(`${pathToFileURL(ssrOutFile).href}?t=${Date.now()}`);
  const { renderRoute, VALID_ROUTES, getRouteSeo, getCanonicalUrl, SITE_URL, SEO_LASTMOD } = ssrModule;

  const baseTemplate = stripManagedSeoTags(fs.readFileSync(templatePath, 'utf8'));

  for (const route of VALID_ROUTES) {
    const seo = getRouteSeo(route, 'he');
    const renderedMarkup = renderRoute(route);
    const headTags = buildSeoHeadTags(seo);

    const html = baseTemplate
      .replace('</head>', `    ${headTags}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${renderedMarkup}</div>`);

    const targetDir = route === 'home' ? distDir : path.resolve(distDir, route);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.resolve(targetDir, 'index.html'), html, 'utf8');
  }

  // Write non-indexable 404.html with graceful GitHub Pages SPA fallback
  fs.writeFileSync(
    path.resolve(distDir, '404.html'),
    build404Html(normalizedBase, SITE_URL),
    'utf8'
  );

  // Sync sitemap.xml in dist/ from single source of truth
  const sitemapXml = buildSitemapXml(VALID_ROUTES, getCanonicalUrl, getRouteSeo, SEO_LASTMOD);
  fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  // Cleanup temp SSR bundle
  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log(`Pre-rendered ${VALID_ROUTES.length} routes + 404.html + sitemap.xml (BASE_URL=${normalizedBase})`);
}

run().catch((err) => {
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.error(err);
  process.exit(1);
});
