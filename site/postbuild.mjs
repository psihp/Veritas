import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const OG_SOURCE = path.join(ROOT_DIR, 'site', 'assets', 'img', 'og-veritas.jpg');

const OG_MIRROR_TARGETS = [
  'img/og-veritas.jpg',
  'veritas/img/og-veritas.jpg',
  'Veritas/img/og-veritas.jpg'
];

const CANONICAL_PAGES = [
  'index.html',
  'economics/index.html',
  'accountability/index.html',
  'policies/index.html',
  'verification/index.html',
  'research/index.html'
];

const REQUIRED_META_TAGS = [
  { attr: 'property', name: 'og:type' },
  { attr: 'property', name: 'og:site_name' },
  { attr: 'property', name: 'og:url' },
  { attr: 'property', name: 'og:title' },
  { attr: 'property', name: 'og:description' },
  { attr: 'property', name: 'og:image' },
  { attr: 'property', name: 'og:image:width' },
  { attr: 'property', name: 'og:image:height' },
  { attr: 'property', name: 'og:image:alt' },
  { attr: 'name', name: 'twitter:card' },
  { attr: 'name', name: 'twitter:title' },
  { attr: 'name', name: 'twitter:description' },
  { attr: 'name', name: 'twitter:image' }
];

function escapeAttr(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseMetaBlock(rawBody) {
  const overrides = {};
  for (const rawLine of rawBody.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const value = line.slice(colonIdx + 1).trim();
    if (key && value) {
      overrides[key] = value;
    }
  }
  return overrides;
}

function replaceMetaContent(html, attr, key, rawValue, relPage) {
  const pattern = new RegExp(
    `(<meta\\s+${attr}="${escapeRegExp(key)}"\\s+content=")([^"]*)(")`,
    'g'
  );
  const matches = html.match(pattern);
  if (!matches || matches.length !== 1) {
    throw new Error(
      `${relPage}: expected exactly 1 <meta ${attr}="${key}"> tag, found ${matches ? matches.length : 0}`
    );
  }
  const escaped = escapeAttr(rawValue);
  return html.replace(pattern, `$1${escaped}$3`);
}

async function listTextFiles(dir) {
  const results = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await listTextFiles(full)));
    } else if (/\.(?:html|css|js|mjs|json|xml|txt|svg)$/i.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

async function mirrorOgImage() {
  const srcBytes = await fs.readFile(OG_SOURCE);
  if (srcBytes.length === 0) {
    throw new Error(`Source image is empty: ${OG_SOURCE}`);
  }

  for (const relTarget of OG_MIRROR_TARGETS) {
    const destPath = path.join(DIST_DIR, relTarget);
    await fs.mkdir(path.dirname(destPath), { recursive: true });
    await fs.copyFile(OG_SOURCE, destPath);
    const destBytes = await fs.readFile(destPath);
    if (!srcBytes.equals(destBytes)) {
      throw new Error(`Mirror byte mismatch: dist/${relTarget}`);
    }
  }

  console.log(
    `Mirrored site/assets/img/og-veritas.jpg (${srcBytes.length} bytes) -> ${OG_MIRROR_TARGETS.map((p) => `dist/${p}`).join(', ')}`
  );
}

async function processPageMetaOverrides() {
  const metaCommentRe = /<!--\s*veritas:meta\b([\s\S]*?)-->\s*/g;
  let overridesApplied = 0;

  for (const relPage of CANONICAL_PAGES) {
    const fullPath = path.join(DIST_DIR, relPage);
    let html = await fs.readFile(fullPath, 'utf8');

    const collected = {};
    let hadMetaBlock = false;
    html = html.replace(metaCommentRe, (_full, body) => {
      hadMetaBlock = true;
      Object.assign(collected, parseMetaBlock(body));
      return '';
    });

    if (hadMetaBlock) {
      if (collected.og_type) {
        html = replaceMetaContent(html, 'property', 'og:type', collected.og_type, relPage);
      }
      if (collected.og_title) {
        html = replaceMetaContent(html, 'property', 'og:title', collected.og_title, relPage);
        if (!collected.twitter_title) {
          html = replaceMetaContent(html, 'name', 'twitter:title', collected.og_title, relPage);
        }
      }
      if (collected.twitter_title) {
        html = replaceMetaContent(html, 'name', 'twitter:title', collected.twitter_title, relPage);
      }
      if (collected.og_description) {
        html = replaceMetaContent(html, 'property', 'og:description', collected.og_description, relPage);
        if (!collected.twitter_description) {
          html = replaceMetaContent(html, 'name', 'twitter:description', collected.og_description, relPage);
        }
      }
      if (collected.twitter_description) {
        html = replaceMetaContent(html, 'name', 'twitter:description', collected.twitter_description, relPage);
      }
      if (collected.og_image_alt) {
        html = replaceMetaContent(html, 'property', 'og:image:alt', collected.og_image_alt, relPage);
        html = replaceMetaContent(html, 'name', 'twitter:image:alt', collected.og_image_alt, relPage);
      }

      await fs.writeFile(fullPath, html, 'utf8');
      overridesApplied += 1;
    }

    // Assert every required OG/Twitter meta tag appears exactly once and no placeholders remain
    for (const tag of REQUIRED_META_TAGS) {
      const re = new RegExp(`<meta\\s+${tag.attr}="${escapeRegExp(tag.name)}"[^>]*>`, 'gi');
      const found = html.match(re) || [];
      if (found.length !== 1) {
        throw new Error(
          `${relPage}: expected exactly 1 <meta ${tag.attr}="${tag.name}">, found ${found.length}`
        );
      }
    }

    if (/\{\{[A-Z0-9_]+\}\}/.test(html)) {
      throw new Error(`${relPage}: unresolved template token {{...}} detected`);
    }
  }

  console.log(
    `Verified OG/Twitter metadata across ${CANONICAL_PAGES.length} canonical pages (${overridesApplied} with per-page overrides).`
  );
}

async function checkNoStaleJpegRefs() {
  const files = await listTextFiles(DIST_DIR);
  for (const file of files) {
    const content = await fs.readFile(file, 'utf8');
    if (content.includes('og-veritas.jpeg')) {
      throw new Error(`Stale og-veritas.jpeg reference found in dist/${path.relative(DIST_DIR, file)}`);
    }
  }
  console.log(`Confirmed zero og-veritas.jpeg references across ${files.length} text files in dist/.`);
}

async function main() {
  await mirrorOgImage();
  await processPageMetaOverrides();
  await checkNoStaleJpegRefs();
}

main().catch((err) => {
  console.error('Postbuild failed:', err);
  process.exit(1);
});
