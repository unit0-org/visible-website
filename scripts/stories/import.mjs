// `pnpm stories:import doc.md title="…" summary="…" name="…" role="…"
// published=2026-12-10`: one story from a Markdown export, for a site whose
// Drive access isn't set up. Fields on the command line win over the table.
import { readFileSync, writeFileSync } from 'node:fs';
import { missingFields, readBody, readTable, slugOf, toStoryFile } from './docToStory.mjs';

const [file, ...pairs] = process.argv.slice(2);
const given = Object.fromEntries(pairs.map((pair) => [pair.slice(0, pair.indexOf('=')), pair.slice(pair.indexOf('=') + 1)]));
const doc = readFileSync(file, 'utf8');
const { source, ...fields } = { ...readTable(doc), ...given };
const missing = missingFields(fields);

if (missing.length) { console.error(`Still needed: ${missing.join(', ')}`); process.exit(1); }

const body = readBody(doc, fields.title);
if (!body) { console.error('Add a line of underscores (_____) where the story ends.'); process.exit(1); }

const path = `src/content/stories/${slugOf(fields)}.md`;
writeFileSync(path, toStoryFile(fields, body, source));
console.log(`Wrote ${path}`);
