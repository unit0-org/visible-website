import assert from 'node:assert/strict';
import { test } from 'node:test';
import { missingFields, readBody, readTable, slugOf, toStoryFile } from './docToStory.mjs';

const DOC = `| **Title** | From baker to builder |
| :-: | :-: |
| **Status** | Published |
| **Name** | Zoë Núñez |
| **Website** | [example.com](https://example.com) |

# Master Story

**The first oven**

She started at five. (Please check comments for 17 ideas)

\\_\\_\\_\\_\\_

# LinkedIn Post Sample

Private draft`;

test('the table gives the fields, without their formatting', () => {
  assert.deepEqual(readTable(DOC), { title: 'From baker to builder', status: 'Published', name: 'Zoë Núñez', website: 'example.com' });
});

test('the story ends at the line, so drafts below it stay private', () => {
  assert.equal(readBody(DOC), '## The first oven\n\nShe started at five.');
});

test('a doc with no closing line gives nothing, rather than its drafts', () => {
  assert.equal(readBody('A story\n\n# LinkedIn Post Sample\n\nPrivate draft'), null);
});

test('the title is not repeated at the top of the story', () => {
  assert.equal(readBody('**My title**\n\nText\n\n_____', 'My title'), 'Text');
});

test('a story without a plain "published" stays in review', () => {
  const file = (status) => toStoryFile({ title: 'T', name: 'N', role: 'R', status }, 'Body');
  assert.match(file('Published'), /status: "published"/);
  assert.match(file('almost published'), /status: "review"/);
  assert.match(file(undefined), /status: "review"/);
});

test('its address comes from the name when none is given', () => {
  assert.equal(slugOf({ name: 'Zoë Núñez' }), 'zoe-nunez');
  assert.deepEqual(missingFields({ title: 'T', name: 'N' }), ['summary', 'published', 'role']);
});
