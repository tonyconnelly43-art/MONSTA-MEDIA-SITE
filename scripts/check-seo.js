#!/usr/bin/env node
/**
 * Guards against the SEO issues found in the Dec 2026 audit:
 *   - titles/descriptions that exceed Google's practical SERP length
 *   - pages that exist under app/ but aren't wired into app/sitemap.ts
 *
 * Run with `npm run check:seo`. Runs automatically before `npm run build`.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TITLE_MAX = 60;
const DESC_MAX = 155;

let failures = 0;

function fail(msg) {
  failures++;
  console.error(`FAIL  ${msg}`);
}

function walk(dir, exts, out = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    const stat = fs.statSync(p);
    if (stat.isDirectory()) {
      if (f === 'node_modules' || f === '.next' || f === '.git') continue;
      walk(p, exts, out);
    } else if (exts.some((e) => f.endsWith(e))) {
      out.push(p);
    }
  }
  return out;
}

function extractString(block, field) {
  const m = block.match(new RegExp(`${field}:\\s*\\n?\\s*(['"\`])([\\s\\S]*?)\\1`));
  return m ? m[2] : null;
}

function checkLength(source, title, description) {
  if (title != null && title.length > TITLE_MAX) {
    fail(`${source}: title is ${title.length} chars (max ${TITLE_MAX}): "${title}"`);
  }
  if (description == null) {
    fail(`${source}: missing a description`);
  } else if (description.length > DESC_MAX) {
    fail(`${source}: description is ${description.length} chars (max ${DESC_MAX}): "${description}"`);
  }
}

// ---- 1. Static app/**/page.tsx pages using buildMetadata({...}) ----
const pageFiles = walk(path.join(ROOT, 'app'), ['.tsx']).filter((f) => f.endsWith('page.tsx'));
for (const f of pageFiles) {
  const content = fs.readFileSync(f, 'utf8');
  const blockMatch = content.match(/buildMetadata\(\{([\s\S]*?)\}\);/);
  if (!blockMatch) continue; // dynamic pages (generateMetadata) are covered via their data source below
  const block = blockMatch[1];
  const title = extractString(block, 'title');
  const description = extractString(block, 'description');
  if (title == null && description == null) continue;
  checkLength(path.relative(ROOT, f), title, description);
}

// ---- 2. Blog posts (content/blog/*.mdx frontmatter) ----
const mdxFiles = walk(path.join(ROOT, 'content'), ['.mdx']);
for (const f of mdxFiles) {
  const content = fs.readFileSync(f, 'utf8');
  const titleMatch = content.match(/^title:\s*"([^"]*)"/m);
  const descMatch = content.match(/^description:\s*"([^"]*)"/m);
  checkLength(path.relative(ROOT, f), titleMatch ? titleMatch[1] : null, descMatch ? descMatch[1] : null);
}

// ---- 3. Branding keyword pages (lib/branding-pages.ts) ----
const brandingPagesFile = path.join(ROOT, 'lib/branding-pages.ts');
const bpContent = fs.readFileSync(brandingPagesFile, 'utf8');
const bpEntries = bpContent.split(/\n\s*\{/).slice(1);
const brandingSlugs = [];
for (const e of bpEntries) {
  const slugMatch = e.match(/slug:\s*'([^']*)'/);
  const titleMatch = e.match(/metaTitle:\s*'([^']*)'/);
  const descMatch = e.match(/metaDescription:\s*\n?\s*'([^']*)'/);
  if (!slugMatch) continue;
  brandingSlugs.push(slugMatch[1]);
  checkLength(`lib/branding-pages.ts [${slugMatch[1]}]`, titleMatch ? titleMatch[1] : null, descMatch ? descMatch[1] : null);
}

// ---- 4. Work portfolio categories (lib/work.ts) ----
const workFile = path.join(ROOT, 'lib/work.ts');
const workContent = fs.readFileSync(workFile, 'utf8');
const workEntries = workContent.split(/metaTitle:\s*'/).slice(1);
for (const e of workEntries) {
  const titleMatch = e.match(/^([^']*)'/);
  const descMatch = e.match(/metaDescription:\s*\n?\s*'([^']*)'/);
  checkLength('lib/work.ts', titleMatch ? titleMatch[1] : null, descMatch ? descMatch[1] : null);
}
// ---- 5. Sitemap coverage: every static page under app/ must be listed in app/sitemap.ts ----
const sitemapFile = path.join(ROOT, 'app/sitemap.ts');
const sitemapContent = fs.readFileSync(sitemapFile, 'utf8');
const staticRoutesMatch = sitemapContent.match(/staticRoutes\s*=\s*\[([\s\S]*?)\]/);
const sitemapStaticRoutes = staticRoutesMatch
  ? [...staticRoutesMatch[1].matchAll(/'([^']*)'/g)].map((m) => m[1])
  : [];

const appDir = path.join(ROOT, 'app');
function findStaticRoutes(dir, base = '') {
  const routes = [];
  for (const f of fs.readdirSync(dir)) {
    if (f === 'api' || f.startsWith('[') || f.startsWith('.')) continue;
    const p = path.join(dir, f);
    if (!fs.statSync(p).isDirectory()) continue;
    const routeBase = `${base}/${f}`;
    const pageFile = path.join(p, 'page.tsx');
    if (fs.existsSync(pageFile)) {
      const pageContent = fs.readFileSync(pageFile, 'utf8');
      const isRedirectOnly =
        /redirect\(/.test(pageContent) &&
        !/buildMetadata\(|generateMetadata|export const metadata/.test(pageContent);
      if (!isRedirectOnly) routes.push(routeBase);
    }
    routes.push(...findStaticRoutes(p, routeBase));
  }
  return routes;
}
const expectedStaticRoutes = findStaticRoutes(appDir).map((r) => r.replace(/^\/$/, ''));
// root app/page.tsx -> home route, represented as '' in the sitemap
if (fs.existsSync(path.join(appDir, 'page.tsx'))) expectedStaticRoutes.push('');

for (const route of expectedStaticRoutes) {
  if (!sitemapStaticRoutes.includes(route)) {
    fail(`app/sitemap.ts is missing static route '${route || '/'}' — add it to the staticRoutes array`);
  }
}

// ---- 6. Sitemap is still wired to the three dynamic data sources ----
const requiredDynamicWiring = [
  ['getAllPostSlugs', 'blog posts (content/blog/*.mdx)'],
  ['brandingPages.map', 'branding keyword pages (lib/branding-pages.ts)'],
  ['getAvailableWorkTypes', 'work portfolio categories (lib/work.ts)'],
];
for (const [needle, label] of requiredDynamicWiring) {
  if (!sitemapContent.includes(needle)) {
    fail(`app/sitemap.ts no longer references ${needle} — ${label} would silently drop out of the sitemap`);
  }
}

// ---- Report ----
if (failures === 0) {
  console.log('check:seo — all titles/descriptions in budget, sitemap covers every static page.');
  process.exit(0);
} else {
  console.error(`\ncheck:seo — ${failures} issue(s) found.`);
  process.exit(1);
}
