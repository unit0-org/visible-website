// `pnpm stories:import doc.md title="…" summary="…" name="…" role="…"
// published=2026-12-10`: one story from a Markdown export, for a site whose
// Drive access isn't set up. Fields on the command line win over the table.
import { readFileSync } from 'node:fs';
import { missingFields, readExtract, readTable, toStory } from './docToStory.mjs';
import { readStories, writeStories } from './storyFile.mjs';

const [file, ...pairs] = process.argv.slice(2);
const given = Object.fromEntries(pairs.map((pair) => [pair.slice(0, pair.indexOf('=')), pair.slice(pair.indexOf('=') + 1)]));
const doc = readFileSync(file, 'utf8');
const { source, ...fields } = { ...readTable(doc), ...given };
const missing = missingFields(fields);

if (missing.length) { console.error(`Still needed: ${missing.join(', ')}`); process.exit(1); }

const extract = readExtract(doc, fields.title);
if (!extract?.length) { console.error('Add a line of underscores (_____) where the extract ends.'); process.exit(1); }

const story = toStory(fields, extract, source);
writeStories([...readStories().filter(({ id }) => id !== story.id), story]);
console.log(`Saved ${story.id}`);
