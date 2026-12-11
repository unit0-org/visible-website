// `pnpm stories:pull`: the Google Docs in the stories folder become entries
// of src/content/stories.json. Moving a doc out of the folder takes its story
// down. Runs in the Stories workflow, which hands it a short-lived
// GOOGLE_ACCESS_TOKEN and the STORIES_FOLDER_ID.
import { missingFields, readExtract, readTable, toStory } from './docToStory.mjs';
import { openFolder } from './drive.mjs';
import { readStories, writeStories } from './storyFile.mjs';

const { GOOGLE_ACCESS_TOKEN, STORIES_FOLDER_ID } = process.env;
if (!GOOGLE_ACCESS_TOKEN || !STORIES_FOLDER_ID) throw new Error('Set GOOGLE_ACCESS_TOKEN and STORIES_FOLDER_ID.');

const { files, read } = await openFolder(GOOGLE_ACCESS_TOKEN, STORIES_FOLDER_ID);
const before = readStories();
// Only entries that came from Drive are ever replaced or removed.
const stories = before.filter(({ source }) => !source);

for (const { id, name } of files) {
  const doc = await read(id);
  const fields = readTable(doc);
  const extract = readExtract(doc, fields.title);
  const missing = [...missingFields(fields), ...(extract?.length ? [] : ['a line of underscores where the extract ends'])];
  if (missing.length) {
    console.warn(`Skipped "${name}": it still needs ${missing.join(', ')}`);
    stories.push(...before.filter(({ source }) => source === id));
    continue;
  }
  stories.push(toStory(fields, extract, id));
  console.log(`Read "${name}"`);
}

writeStories(stories);
