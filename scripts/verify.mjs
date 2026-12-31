import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const EXPECTED_DIST_FILES = [
  'index.html',
  'economics/index.html',
  'accountability/index.html',
  'policies/index.html',
  'verification/index.html',
  'research/index.html',
  'finances-and-model/index.html',
  '404.html',
  '.nojekyll'
];

const MAIN_PAGES = [
  'index.html',
  'economics/index.html',
  'accountability/index.html',
  'policies/index.html',
  'verification/index.html',
  'research/index.html'
];

const REQUIRED_BENCHMARK_URLS = [
  'https://numbers.stm-assoc.org/',
  'https://www.deltathink.com/news-views-market-sizing-update-2026',
  'https://www.deltathink.com/news-views-open-access-charges-when-on-trend-still-means-higher-spend',
  'https://www.deltathink.com/news-views-your-mileage-may-vary-why-apc-averages-dont-tell-the-whole-story',
  'https://www.research4life.org/access/',
  'https://www.research4life.org/access/eligibility/',
  'https://subscribetoopencommunity.org/',
  'https://en.wikipedia.org/wiki/Subscribe_to_Open'
];

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function listHtmlFiles(dir) {
  const results = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await listHtmlFiles(full)));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function extractIds(html) {
  const ids = new Set();
  const re = /\bid="([^"]+)"/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    ids.add(m[1]);
  }
  return ids;
}

function extractUrls(html) {
  const refs = [];
  const re = /\b(?:href|src)="([^"]+)"/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    refs.push(m[1]);
  }
  return refs;
}

function stripTags(str) {
  return str
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-zA-Z0-9#]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractMainParagraphs(html) {
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const body = mainMatch ? mainMatch[1] : html;
  const paragraphs = [];
  const re = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  let m;
  while ((m = re.exec(body)) !== null) {
    const text = stripTags(m[1]).toLowerCase();
    if (text.length >= 60) {
      paragraphs.push(text);
    }
  }
  return paragraphs;
}

async function resolveTargetFile(fromFile, cleanPath) {
  let candidate;
  if (cleanPath.startsWith('/Veritas/')) {
    candidate = path.join(DIST_DIR, cleanPath.slice('/Veritas/'.length));
  } else if (cleanPath === '/Veritas') {
    candidate = path.join(DIST_DIR, 'index.html');
  } else if (cleanPath.startsWith('/')) {
    candidate = path.join(DIST_DIR, cleanPath.slice(1));
  } else {
    candidate = path.resolve(path.dirname(fromFile), cleanPath);
  }

  if (cleanPath === '' || cleanPath.endsWith('/')) {
    return path.join(candidate, 'index.html');
  }
  if (await exists(candidate)) {
    const stat = await fs.stat(candidate);
    if (stat.isDirectory()) {
      return path.join(candidate, 'index.html');
    }
    return candidate;
  }
  const asIndex = path.join(candidate, 'index.html');
  if (await exists(asIndex)) {
    return asIndex;
  }
  return candidate;
}

async function verify() {
  const errors = [];
  let checksPassed = 0;

  const pass = (msg) => {
    checksPassed += 1;
    console.log(`  PASS  ${msg}`);
  };
  const fail = (msg) => {
    errors.push(msg);
    console.error(`  FAIL  ${msg}`);
  };

  console.log('Veritas static verification suite');
  console.log('---------------------------------');

  // 1. Expected build outputs
  for (const rel of EXPECTED_DIST_FILES) {
    const target = path.join(DIST_DIR, rel);
    if (await exists(target)) {
      pass(`output exists: dist/${rel}`);
    } else {
      fail(`missing expected output: dist/${rel}`);
    }
  }

  // 2. Preserved source briefs & draft exclusion
  for (const doc of ['VERITAS_MASTER_BRIEF.md', 'VERITAS_ACCOUNTABILITY_ADDENDUM.md', 'LICENSE']) {
    if (await exists(path.join(ROOT_DIR, doc))) {
      pass(`root document intact: ${doc}`);
    } else {
      fail(`missing root document: ${doc}`);
    }
  }
  const distDraftsExists = await exists(path.join(DIST_DIR, 'drafts'));
  const repoDraftExists = await exists(path.join(ROOT_DIR, 'drafts/launch-pack.md'));
  if (!distDraftsExists && repoDraftExists) {
    pass('drafts/launch-pack.md stays staged outside dist/');
  } else {
    fail(`draft staging check failed (dist/drafts=${distDraftsExists}, drafts/launch-pack.md=${repoDraftExists})`);
  }

  // 3. Load all HTML files & ID maps
  const htmlFiles = await listHtmlFiles(DIST_DIR);
  const htmlCache = new Map();
  const idCache = new Map();

  for (const file of htmlFiles) {
    const content = await fs.readFile(file, 'utf8');
    htmlCache.set(file, content);
    idCache.set(file, extractIds(content));
  }

  // 4. Internal links, asset paths, and fragment anchors
  let internalLinksChecked = 0;
  for (const [file, content] of htmlCache.entries()) {
    const relFile = path.relative(DIST_DIR, file);
    const urls = extractUrls(content);
    for (const rawUrl of urls) {
      if (
        rawUrl.startsWith('http://') ||
        rawUrl.startsWith('https://') ||
        rawUrl.startsWith('mailto:') ||
        rawUrl.startsWith('data:') ||
        rawUrl.startsWith('tel:')
      ) {
        continue;
      }
      internalLinksChecked += 1;

      const [rawPathPart, hashPart] = rawUrl.split('#');
      const pathPart = rawPathPart.split('?')[0];
      let targetFile;
      if (!pathPart) {
        targetFile = file;
      } else {
        targetFile = await resolveTargetFile(file, pathPart);
      }

      if (!(await exists(targetFile))) {
        fail(`${relFile}: broken internal reference "${rawUrl}" -> ${path.relative(DIST_DIR, targetFile)}`);
        continue;
      }

      if (hashPart && targetFile.endsWith('.html')) {
        const targetIds = idCache.get(targetFile) ?? extractIds(await fs.readFile(targetFile, 'utf8'));
        if (!targetIds.has(hashPart)) {
          fail(`${relFile}: missing anchor "#${hashPart}" in ${path.relative(DIST_DIR, targetFile)}`);
        }
      }
    }
  }
  if (errors.length === 0 || internalLinksChecked > 0) {
    const linkErrors = errors.filter((e) => e.includes('broken internal') || e.includes('missing anchor')).length;
    if (linkErrors === 0) {
      pass(`zero broken internal links/assets/anchors (${internalLinksChecked} references checked across ${htmlFiles.length} HTML files)`);
    }
  }

  // 5. Semantic SEO check: single <h1>, non-empty <title>, non-empty <meta description>
  for (const rel of MAIN_PAGES) {
    const full = path.join(DIST_DIR, rel);
    const content = htmlCache.get(full);
    if (!content) continue;
    const h1Count = (content.match(/<h1\b/gi) || []).length;
    const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
    const descMatch = content.match(/<meta\s+name="description"\s+content="([^"]+)"/i);

    if (h1Count === 1) {
      pass(`${rel}: single <h1>`);
    } else {
      fail(`${rel}: expected 1 <h1>, found ${h1Count}`);
    }

    if (titleMatch && titleMatch[1].trim().length >= 5) {
      pass(`${rel}: valid <title>`);
    } else {
      fail(`${rel}: missing or empty <title>`);
    }

    if (descMatch && descMatch[1].trim().length >= 20) {
      pass(`${rel}: valid <meta name="description">`);
    } else {
      fail(`${rel}: missing or short <meta name="description">`);
    }
  }

  // 6. Zero duplicate boilerplate paragraphs across all 6 main pages
  const seenParagraphs = new Map();
  let dupCount = 0;
  for (const rel of MAIN_PAGES) {
    const full = path.join(DIST_DIR, rel);
    const content = htmlCache.get(full);
    if (!content) continue;
    for (const p of extractMainParagraphs(content)) {
      const prior = seenParagraphs.get(p);
      if (prior && prior !== rel) {
        dupCount += 1;
        fail(`duplicate paragraph (>=60 chars) across ${prior} and ${rel}: "${p.slice(0, 72)}..."`);
      } else {
        seenParagraphs.set(p, rel);
      }
    }
  }
  if (dupCount === 0) {
    pass(`zero duplicate main-content paragraphs across ${MAIN_PAGES.length} routes (${seenParagraphs.size} unique paragraphs scanned)`);
  }

  // 7. Required benchmark URLs present in research page
  const researchFile = path.join(DIST_DIR, 'research/index.html');
  const researchHtml = htmlCache.get(researchFile) || '';
  for (const url of REQUIRED_BENCHMARK_URLS) {
    if (researchHtml.includes(url)) {
      pass(`benchmark cited: ${url}`);
    } else {
      fail(`missing required benchmark URL in research/index.html: ${url}`);
    }
  }

  // 8. All 4 TODO(verify) anchors present and cross-linked from key dossiers
  const researchIds = idCache.get(researchFile) || new Set();
  for (const anchor of ['todo-verify', 'todo-verify-1', 'todo-verify-2', 'todo-verify-3', 'todo-verify-4']) {
    if (researchIds.has(anchor)) {
      pass(`research anchor intact: #${anchor}`);
    } else {
      fail(`missing required research anchor: #${anchor}`);
    }
  }
  for (const rel of ['economics/index.html', 'accountability/index.html', 'verification/index.html']) {
    const content = htmlCache.get(path.join(DIST_DIR, rel)) || '';
    if (content.includes('../research/#todo-verify')) {
      pass(`cross-link to TODO(verify) present in ${rel}`);
    } else {
      fail(`missing cross-link to ../research/#todo-verify in ${rel}`);
    }
  }

  // 9. Legacy redirect check
  const redirectHtml = htmlCache.get(path.join(DIST_DIR, 'finances-and-model/index.html')) || '';
  if (redirectHtml.includes('../economics/')) {
    pass('legacy finances-and-model/ redirects cleanly to ../economics/');
  } else {
    fail('legacy finances-and-model/ redirect target missing');
  }

  // 10. Cloudflare Web Analytics guard
  const analyticsPartialPath = path.join(ROOT_DIR, 'site', 'partials', 'cloudflare-analytics.html');
  if (await exists(analyticsPartialPath)) {
    pass('partial exists: site/partials/cloudflare-analytics.html');
  } else {
    fail('missing partial: site/partials/cloudflare-analytics.html');
  }
  const pkg = JSON.parse(await fs.readFile(path.join(ROOT_DIR, 'package.json'), 'utf8'));
  const cloudflareToken = String(
    process.env.CLOUDFLARE_ANALYTICS_TOKEN ?? pkg.params?.cloudflareToken ?? ''
  ).trim();
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    process.env.VERITAS_ENV === 'production' ||
    process.argv.includes('--production');
  const expectedSnippet = `<!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "${cloudflareToken}"}'></script><!-- End Cloudflare Web Analytics -->`;

  if (isProduction && cloudflareToken) {
    for (const rel of [...MAIN_PAGES, '404.html']) {
      const content = htmlCache.get(path.join(DIST_DIR, rel)) || '';
      const beforeBody = content.includes(`${expectedSnippet}\n</body>`);
      if (beforeBody) {
        pass(`production beacon present before </body>: dist/${rel}`);
      } else {
        fail(`production beacon missing or misplaced in dist/${rel}`);
      }
    }
    if (!redirectHtml.includes('static.cloudflareinsights.com/beacon.min.js')) {
      pass('legacy redirect page omits beacon to avoid double-counting');
    } else {
      fail('legacy redirect page should omit Cloudflare beacon');
    }
  } else {
    let leakedFiles = 0;
    for (const [file, content] of htmlCache.entries()) {
      if (content.includes('static.cloudflareinsights.com/beacon.min.js')) {
        leakedFiles += 1;
        fail(`beacon leaked into non-production/empty-token build: dist/${path.relative(DIST_DIR, file)}`);
      }
    }
    if (leakedFiles === 0) {
      pass(`beacon omitted across all ${htmlFiles.length} HTML files (isProduction=${isProduction}, hasToken=${Boolean(cloudflareToken)})`);
    }
  }

  console.log('---------------------------------');
  console.log(`Summary: ${checksPassed} passed, ${errors.length} failed.`);
  if (errors.length > 0) {
    process.exit(1);
  }
}

verify().catch((err) => {
  console.error('Verification error:', err);
  process.exit(1);
});
