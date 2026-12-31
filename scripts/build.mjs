import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const SITE_DIR = path.join(ROOT_DIR, 'site');
const PARTIALS_DIR = path.join(SITE_DIR, 'partials');
const PAGES_DIR = path.join(SITE_DIR, 'pages');
const ASSETS_DIR = path.join(SITE_DIR, 'assets');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const NAV_ITEMS = [
  { key: 'home', label: 'Thesis', href: '{{ROOT}}' },
  { key: 'economics', label: 'Economics & Royalties', href: '{{ROOT}}economics/' },
  { key: 'accountability', label: 'Accountability & Audits', href: '{{ROOT}}accountability/' },
  { key: 'policies', label: 'Policies & Access', href: '{{ROOT}}policies/' },
  { key: 'verification', label: 'Verification & DIY Kits', href: '{{ROOT}}verification/' },
  { key: 'research', label: 'Research & Proposals', href: '{{ROOT}}research/' }
];

const ROUTES = [
  {
    navKey: 'home',
    source: 'home.html',
    output: 'index.html',
    rootPrefix: './',
    canonicalPath: '',
    title: 'Veritas — Zero-APC Scientific Publishing Architecture',
    description:
      'An exploratory specification for zero-APC scholarly publishing grounded in institutional memberships, Option A citation royalties, contractual accountability, DIY verification kits, and regional equity windows.',
    script: 'js/home-thesis.js'
  },
  {
    navKey: 'economics',
    source: 'economics.html',
    output: 'economics/index.html',
    rootPrefix: '../',
    canonicalPath: 'economics/',
    title: 'Economics & Royalties — Veritas',
    description:
      'Zero-APC membership economics, 40/25/15/20 institutional pool split, Option A author royalty split (65/15/20), interactive simulator, anti-cartel circuit breakers, and illustrative runway scenarios.',
    script: 'js/economics-sim.js'
  },
  {
    navKey: 'accountability',
    source: 'accountability.html',
    output: 'accountability/index.html',
    rootPrefix: '../',
    canonicalPath: 'accountability/',
    title: 'Accountability & Open Audits — Veritas',
    description:
      'Signed royalty attestations, contractual clawback/setoff remedies flagged for legal review, separated defense and appeals workflow, and a public financial and anonymized dispute audit ledger template.',
    script: 'js/accountability-audit.js'
  },
  {
    navKey: 'policies',
    source: 'policies.html',
    output: 'policies/index.html',
    rootPrefix: '../',
    canonicalPath: 'policies/',
    title: 'Policies & Global Access — Veritas',
    description:
      'Regional access horizons anchored to Research4Life Group A/B criteria, honest comparisons with Diamond OA and Subscribe-to-Open, and a living policy changelog.',
    script: 'js/policies-access.js'
  },
  {
    navKey: 'verification',
    source: 'verification.html',
    output: 'verification/index.html',
    rootPrefix: '../',
    canonicalPath: 'verification/',
    title: 'Verification & DIY Lab Kits — Veritas',
    description:
      'Cryptographic provenance manifests, cross-layer watermark clash audits, automated statistical checks, open DIY scientific hardware and calibration kits, and verification bounties.',
    script: 'js/verification-lab.js'
  },
  {
    navKey: 'research',
    source: 'research.html',
    output: 'research/index.html',
    rootPrefix: '../',
    canonicalPath: 'research/',
    title: 'Research, Proposals & Benchmarks — Veritas',
    description:
      'Literature-grounded publishing proposals explicitly separated from verified STM, Delta Think, Research4Life, and S2O benchmarks plus all four open TODO(verify) items.',
    script: 'js/research-ledger.js'
  }
];

function renderNav(activeKey, rootPrefix) {
  return NAV_ITEMS.map((item) => {
    const isActive = item.key === activeKey;
    const href = item.href.replaceAll('{{ROOT}}', rootPrefix);
    const cls = isActive ? 'site-nav__link is-active' : 'site-nav__link';
    const aria = isActive ? ' aria-current="page"' : '';
    return `<li class="site-nav__item"><a class="${cls}" href="${href}"${aria}>${item.label}</a></li>`;
  }).join('\n        ');
}

function escapeAttr(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath);
    } else {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

async function writeRedirectPage() {
  const redirectDir = path.join(DIST_DIR, 'finances-and-model');
  await fs.mkdir(redirectDir, { recursive: true });
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Redirecting to Economics &amp; Royalties — Veritas</title>
  <meta name="description" content="Legacy Veritas route redirecting to Economics & Royalties.">
  <meta http-equiv="refresh" content="0; url=../economics/">
  <link rel="canonical" href="../economics/">
  <style>
    body {
      margin: 0;
      padding: 4rem 1.5rem;
      background: #FAF8F3;
      color: #161D27;
      font-family: Georgia, "Times New Roman", serif;
      line-height: 1.6;
    }
    main {
      max-width: 38rem;
      margin: 0 auto;
      padding: 2rem 2.25rem;
      background: #FDFCF9;
      border: 1px solid rgba(22, 29, 39, 0.16);
      border-top: 3px solid #161D27;
    }
    p.rubric {
      margin: 0 0 0.75rem;
      font-family: system-ui, sans-serif;
      font-size: 0.75rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #636E7E;
    }
    h1 { margin: 0 0 1rem; font-size: 1.6rem; font-weight: 600; }
    a { color: #B43E22; text-decoration-thickness: 1px; text-underline-offset: 3px; }
  </style>
</head>
<body>
  <main>
    <p class="rubric">Veritas · Route Migration Notice</p>
    <h1>This specification has moved to Economics &amp; Royalties.</h1>
    <p>The former <code>/finances-and-model/</code> route is preserved as a redirect to the expanded economic specification, royalty-cap simulator, and anti-cartel circuit breakers.</p>
    <p><a href="../economics/">Continue to Economics &amp; Royalties &rarr;</a></p>
  </main>
</body>
</html>
`;
  await fs.writeFile(path.join(redirectDir, 'index.html'), html, 'utf8');
}

const IS_PRODUCTION =
  process.env.NODE_ENV === 'production' ||
  process.env.VERITAS_ENV === 'production' ||
  process.argv.includes('--production');

async function writeNotFoundPage(analyticsTag = '') {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Not Found — Veritas</title>
  <meta name="description" content="The requested Veritas specification route could not be found.">
  <style>
    body {
      margin: 0;
      padding: 4rem 1.5rem;
      background: #FAF8F3;
      color: #161D27;
      font-family: Georgia, "Times New Roman", serif;
      line-height: 1.6;
    }
    main {
      max-width: 42rem;
      margin: 0 auto;
      padding: 2.5rem;
      background: #FDFCF9;
      border: 1px solid rgba(22, 29, 39, 0.16);
      border-top: 3px solid #B43E22;
    }
    .rubric {
      margin: 0 0 0.75rem;
      font-family: system-ui, sans-serif;
      font-size: 0.75rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #B43E22;
      font-weight: 600;
    }
    h1 { margin: 0 0 1rem; font-size: 2rem; line-height: 1.15; font-weight: 600; }
    p { margin: 0 0 1.25rem; font-family: system-ui, sans-serif; color: #323B48; }
    nav { display: flex; flex-wrap: wrap; gap: 0.75rem 1.25rem; padding-top: 1rem; border-top: 1px solid rgba(22, 29, 39, 0.15); font-family: system-ui, sans-serif; font-size: 0.92rem; }
    a { color: #161D27; text-decoration-color: rgba(180, 62, 34, 0.55); text-underline-offset: 3px; }
    a:hover { color: #B43E22; }
  </style>
</head>
<body>
  <main>
    <p class="rubric">HTTP 404 · Unresolved Folio</p>
    <h1>That Veritas route does not exist in this edition.</h1>
    <p>Older Hugo taxonomy or draft URLs have been replaced by six canonical static routes. Use the index below to return to the specification.</p>
    <nav aria-label="Recovery navigation">
      <a href="/Veritas/">Thesis</a>
      <a href="/Veritas/economics/">Economics &amp; Royalties</a>
      <a href="/Veritas/accountability/">Accountability &amp; Audits</a>
      <a href="/Veritas/policies/">Policies &amp; Access</a>
      <a href="/Veritas/verification/">Verification &amp; DIY Kits</a>
      <a href="/Veritas/research/">Research &amp; Proposals</a>
    </nav>
  </main>${analyticsTag}
</body>
</html>
`;
  await fs.writeFile(path.join(DIST_DIR, '404.html'), html, 'utf8');
}

async function build() {
  const start = performance.now();

  await fs.rm(DIST_DIR, { recursive: true, force: true });
  await fs.mkdir(DIST_DIR, { recursive: true });

  const [pkgRaw, headTpl, headerTpl, footerTpl, cloudflareTpl] = await Promise.all([
    fs.readFile(path.join(ROOT_DIR, 'package.json'), 'utf8'),
    fs.readFile(path.join(PARTIALS_DIR, 'head.html'), 'utf8'),
    fs.readFile(path.join(PARTIALS_DIR, 'header.html'), 'utf8'),
    fs.readFile(path.join(PARTIALS_DIR, 'footer.html'), 'utf8'),
    fs.readFile(path.join(PARTIALS_DIR, 'cloudflare-analytics.html'), 'utf8')
  ]);
  const pkg = JSON.parse(pkgRaw);
  const cloudflareToken = String(
    process.env.CLOUDFLARE_ANALYTICS_TOKEN ?? pkg.params?.cloudflareToken ?? ''
  ).trim();
  const analyticsTag =
    IS_PRODUCTION && cloudflareToken
      ? `\n  ${cloudflareTpl.trim().replaceAll('{{CLOUDFLARE_TOKEN}}', escapeAttr(cloudflareToken))}`
      : '';

  await copyDir(ASSETS_DIR, path.join(DIST_DIR, 'assets'));

  for (const route of ROUTES) {
    const pageContent = await fs.readFile(path.join(PAGES_DIR, route.source), 'utf8');
    const navItemsHtml = renderNav(route.navKey, route.rootPrefix);
    const scriptTag = route.script
      ? `<script type="module" src="${route.rootPrefix}assets/${route.script}?v=0.4.1"></script>`
      : '';

    const head = headTpl
      .replaceAll('{{TITLE}}', escapeAttr(route.title))
      .replaceAll('{{DESCRIPTION}}', escapeAttr(route.description))
      .replaceAll('{{ROOT}}', route.rootPrefix)
      .replaceAll('{{CANONICAL_PATH}}', route.canonicalPath);

    const header = headerTpl
      .replaceAll('{{NAV_ITEMS}}', navItemsHtml)
      .replaceAll('{{ROOT}}', route.rootPrefix);

    const footer = footerTpl.replaceAll('{{ROOT}}', route.rootPrefix);

    const content = pageContent.replaceAll('{{ROOT}}', route.rootPrefix);

    const fullHtml = `<!DOCTYPE html>
<html lang="en">
${head}
<body class="page-${route.navKey}">
  <a class="skip-link" href="#main-content">Skip to content</a>
  ${header}
  <main id="main-content" class="site-main">
    ${content}
  </main>
  ${footer}
  <script type="module" src="${route.rootPrefix}assets/js/site-nav.js?v=0.4.1"></script>
  ${scriptTag}${analyticsTag}
</body>
</html>
`;

    const outPath = path.join(DIST_DIR, route.output);
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, fullHtml, 'utf8');
  }

  await writeRedirectPage();
  await writeNotFoundPage(analyticsTag);
  await fs.writeFile(path.join(DIST_DIR, '.nojekyll'), '', 'utf8');

  const elapsed = (performance.now() - start).toFixed(1);
  console.log(`Built ${ROUTES.length} primary pages + redirect + 404.html into dist/ in ${elapsed}ms.`);
}

build().catch((err) => {
  console.error('Build failed:', err);
  process.exit(1);
});
