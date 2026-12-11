// Turns one Google Doc, exported as Markdown, into a story file. The doc
// starts with a two-column table (Title, Summary, Status, …); the story
// follows; a line of underscores ends it, so drafts and posts kept below
// in the same doc never reach the site.
const FIELDS = {
  title: 'title', summary: 'summary', status: 'status', published: 'published', updated: 'updated',
  topics: 'topics', address: 'slug', name: 'name', role: 'role', company: 'company',
  website: 'website', linkedin: 'linkedin', 'photo description': 'photoAlt',
};
const ROW = /^\|\s*(.+?)\s*\|\s*(.*?)\s*\|\s*$/;
const END = /^(\\?_){5,}\s*$/;

const plain = (text) => text.replace(/\*\*|\\(?=[-_.!#&+~>])/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim();

export function readTable(markdown) {
  const fields = {};
  for (const line of markdown.split('\n')) {
    const [, label, value] = line.match(ROW) ?? [];
    const field = label && FIELDS[plain(label).toLowerCase()];
    if (field && plain(value)) fields[field] = plain(value);
  }
  return fields;
}

// Docs bold a line where a heading was meant; a hidden heading is a heading
// search engines miss.
const asHeading = (line) => line.replace(/^\*\*([^*]+)\*\*\s*$/, '## $1');
const isStory = (line) => !ROW.test(line) && !/^#\s/.test(line) && !/^!\[/.test(line) && !/^\[image\d+\]:/.test(line);

const sameText = (line, title) => Boolean(title) && plain(line).toLowerCase() === title.toLowerCase();

// Null when the doc has no closing line: there is then no telling the story
// from the private notes below it, so nothing is taken.
export function readBody(markdown, title) {
  const lines = markdown.split('\n').map((line) => line.trimEnd());
  const end = lines.findIndex((line) => END.test(line.trim()));
  if (end === -1) return null;
  const story = lines.slice(0, end).filter(isStory).filter((line) => !sameText(line, title));

  return story.map(asHeading).join('\n')
    .replace(/\s*\(please check comments[^)]*\)/gi, '')
    .replace(/\n{3,}/g, '\n\n').trim();
}

const REQUIRED = ['title', 'summary', 'published', 'name', 'role'];
export const missingFields = (fields) => REQUIRED.filter((field) => !fields[field]);

export const slugOf = ({ slug, name }) => (slug || name).normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const yaml = (value, pad = '') => Object.entries(value).filter(([, item]) => item)
  .map(([key, item]) => `${pad}${key}: ${JSON.stringify(item)}`).join('\n');

// Anything but a plain "published" stays in review: a story goes live only
// when someone wrote that it may.
export function toStoryFile({ name, role, company, website, linkedin, slug, topics, status, ...rest }, body, source) {
  const front = { ...rest, source, status: status?.toLowerCase() === 'published' ? 'published' : 'review' };
  const list = (topics ?? '').split(',').map((topic) => topic.trim()).filter(Boolean);

  return `---\n${yaml(front)}\ntopics: ${JSON.stringify(list)}\nperson:\n${yaml({ name, role, company, website, linkedin }, '  ')}\n---\n\n${body}\n`;
}
