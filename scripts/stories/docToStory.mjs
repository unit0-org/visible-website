// Turns one Google Doc, exported as Markdown, into an entry of
// src/content/stories.json. The doc
// starts with a two-column table (Title, Summary, Status, …); the extract
// follows; a line of underscores ends it, so drafts and posts kept below
// in the same doc never reach the site.
const FIELDS = {
  title: 'title', summary: 'summary', status: 'status', published: 'published', updated: 'updated',
  topics: 'topics', address: 'slug', name: 'name', role: 'role', company: 'company',
  website: 'website', linkedin: 'linkedin', 'full story': 'fullStory',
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

const HEADING = /^(#{1,6}\s|\*\*[^*]+\*\*\s*$)/;
const isStory = (line) => !ROW.test(line) && !HEADING.test(line) && !/^!\[/.test(line) && !/^\[image\d+\]:/.test(line);

const sameText = (line, title) => Boolean(title) && plain(line).toLowerCase() === title.toLowerCase();

// The paragraphs of the extract, as plain text. Null when the doc has no
// closing line: there is then no telling it from the private notes below.
export function readExtract(markdown, title) {
  const lines = markdown.split('\n').map((line) => line.trim());
  const end = lines.findIndex((line) => END.test(line));
  if (end === -1) return null;
  const text = lines.slice(0, end).filter(isStory).filter((line) => !sameText(line, title)).join('\n');

  return text.replace(/\s*\(please check comments[^)]*\)/gi, '')
    .split(/\n{2,}/).map((part) => plain(part.replace(/\n/g, ' '))).filter(Boolean);
}

const REQUIRED = ['title', 'summary', 'published', 'name', 'role'];
export const missingFields = (fields) => REQUIRED.filter((field) => !fields[field]);

export const slugOf = ({ slug, name }) => (slug || name).normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const filled = (value) => Object.fromEntries(Object.entries(value).filter(([, item]) => item));

// Anything but a plain "published" stays in review: a story goes live only
// when someone wrote that it may.
export function toStory(fields, extract, source) {
  const { title, summary, status, published, updated, topics, name, role, company, website, linkedin, fullStory } = fields;

  return filled({
    id: slugOf(fields), title, summary, published, updated, source, fullStory, extract,
    status: status?.toLowerCase() === 'published' ? 'published' : 'review',
    topics: (topics ?? '').split(',').map((topic) => topic.trim()).filter(Boolean),
    person: filled({ name, role, company, website, linkedin }),
  });
}
