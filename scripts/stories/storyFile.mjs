// The one file the stories live in.
import { readFileSync, writeFileSync } from 'node:fs';

const FILE = 'src/content/stories.json';

export const readStories = () => JSON.parse(readFileSync(FILE, 'utf8'));
export const writeStories = (stories) => writeFileSync(FILE, `${JSON.stringify(stories, null, 2)}\n`);
