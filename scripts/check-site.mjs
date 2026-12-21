// Reads the built pages the way a search engine and a phone would, and fails
// the build on what would hurt either. Runs at the end of `pnpm build`.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { site } from '../src/config.ts';

const DIST = 'dist';
const KB = 1024;
const BUDGET = { html: 40 * KB, script: 30 * KB, image: 250 * KB };
const problems = [];
const titles = new Map();
const files = readdirSync(DIST, { recursive: true }).map(String);
const gzipped = (path) => gzipSync(readFileSync(path)).length;
const find = (html, pattern) => html.match(pattern)?.[1];
const say = (page, problem) => problems.push(`${page}: ${problem}`);

const isThere = (href) => {
  const path = join(DIST, decodeURI(href.split(/[?#]/)[0]));
  return existsSync(path) && (statSync(path).isFile() || existsSync(join(path, 'index.html')));
};

function checkHead(page, html) {
  const title = find(html, /<title>([^<]*)<\/title>/) ?? '';
  const description = find(html, /<meta name="description" content="([^"]*)"/) ?? '';
  if (title.length < 15 || title.length > 70) say(page, `title is ${title.length} characters (15 to 70): ${title}`);
  if (description.length < 30 || description.length > 170) say(page, `description is ${description.length} characters (30 to 170)`);
  if (titles.has(title)) say(page, `same title as ${titles.get(title)}`);
  titles.set(title, page);
  if (!html.includes('rel="canonical"')) say(page, 'no canonical address');
  const image = find(html, /property="og:image" content="([^"]*)"/);
  if (!image || !isThere(new URL(image).pathname)) say(page, `social card missing: ${image}`);
}

function checkSchema(page, html) {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
  if (!blocks.length) return say(page, 'no structured data');
  blocks.forEach(([, json]) => { try { JSON.parse(json); } catch { say(page, 'structured data is not valid JSON'); } });
}

function checkBody(page, html) {
  const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1 !== 1) say(page, `${h1} h1 headings, should be 1`);
  if (/TODO\(/.test(html)) say(page, 'a TODO is still on the page');
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt[=\s>]/.test(tag)) say(page, `image without alt: ${tag.slice(0, 90)}`);
    if (!/\bwidth=/.test(tag) || !/\bheight=/.test(tag)) say(page, `image without its size (layout shift): ${tag.slice(0, 90)}`);
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="(\/[^"]*)"/g)) if (!isThere(href)) say(page, `broken link: ${href}`);
  for (const [tag] of html.matchAll(/<a\b[^>]*\shref="\/[^"]*"[^>]*>/g))
    if (/target="_blank"|rel="[^"]*nofollow/.test(tag)) say(page, `a link within the site opens a new tab or is nofollow: ${tag.slice(0, 90)}`);
}

// A story's page is what search engines and link previews come for.
function checkStory(page, html) {
  if (!/"@type":"Article"/.test(html)) say(page, 'a story without Article structured data');
  if (!html.includes('property="article:published_time"')) say(page, 'a story without its publication date in the head');
}

for (const page of files.filter((name) => name.endsWith('.html'))) {
  const html = readFileSync(join(DIST, page), 'utf8');
  checkHead(page, html); checkSchema(page, html); checkBody(page, html);
  if (/^stories\/(?!sample-)[^/]+\/index\.html$/.test(page) && !html.includes('name="robots" content="noindex')) checkStory(page, html);
  if (gzipped(join(DIST, page)) > BUDGET.html) say(page, `${Math.round(gzipped(join(DIST, page)) / KB)} KB of HTML, at most 40`);
}

const scripts = files.filter((name) => name.endsWith('.js')).reduce((sum, name) => sum + gzipped(join(DIST, name)), 0);
if (scripts > BUDGET.script) problems.push(`scripts are ${Math.round(scripts / KB)} KB gzipped in all, at most 30`);
for (const name of files.filter((file) => /\.(png|jpe?g|webp|avif)$/.test(file)))
  if (statSync(join(DIST, name)).size > BUDGET.image) problems.push(`${name}: over 250 KB`);

if (problems.length) { console.error(`check-site found ${problems.length}:\n${problems.join('\n')}`); process.exit(1); }
console.log(`check-site: ${titles.size} pages ok, ${Math.round(scripts / KB)} KB of scripts in all${site.isLaunched ? '' : ' (not launched: noindex)'}`);
