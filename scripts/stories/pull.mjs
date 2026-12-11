// `pnpm stories:pull`: the Google Docs in the stories folder become
// src/content/stories/*.md. Moving a doc out of the folder takes its story
// down. Runs in the Stories workflow, which hands it a
// short-lived GOOGLE_ACCESS_TOKEN and the STORIES_FOLDER_ID.
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { missingFields, readBody, readTable, slugOf, toStoryFile } from './docToStory.mjs';
import { openFolder } from './drive.mjs';

const { GOOGLE_ACCESS_TOKEN, STORIES_FOLDER_ID } = process.env;
if (!GOOGLE_ACCESS_TOKEN || !STORIES_FOLDER_ID) throw new Error('Set GOOGLE_ACCESS_TOKEN and STORIES_FOLDER_ID.');

const DIR = 'src/content/stories';
const { files, read } = await openFolder(GOOGLE_ACCESS_TOKEN, STORIES_FOLDER_ID);
const kept = new Set();

for (const { id, name } of files) {
  const doc = await read(id);
  const fields = readTable(doc);
  const body = readBody(doc, fields.title);
  const missing = [...missingFields(fields), ...(body ? [] : ['a line of underscores where the story ends'])];
  if (missing.length) { console.warn(`Skipped "${name}": it still needs ${missing.join(', ')}`); kept.add(id); continue; }
  writeFileSync(`${DIR}/${slugOf(fields)}.md`, toStoryFile(fields, body, id));
  kept.add(id);
  console.log(`${slugOf(fields)} ← ${name}`);
}

// Only files that came from Drive are ever removed.
for (const file of readdirSync(DIR).filter((name) => name.endsWith('.md'))) {
  const source = readFileSync(`${DIR}/${file}`, 'utf8').match(/^source: "(.+)"$/m)?.[1];
  if (source && !kept.has(source)) { rmSync(`${DIR}/${file}`); console.log(`Removed ${file}: its doc left the folder`); }
}
