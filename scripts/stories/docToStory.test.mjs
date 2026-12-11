import assert from 'node:assert/strict';
import { test } from 'node:test';
import { missingFields, readExtract, readTable, slugOf, toStory } from './docToStory.mjs';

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
  assert.deepEqual(readExtract(DOC), ['She started at five.']);
});

test('a doc with no closing line gives nothing, rather than its drafts', () => {
  assert.equal(readExtract('A story\n\n# LinkedIn Post Sample\n\nPrivate draft'), null);
});

test('the title is not repeated at the top of the story', () => {
  assert.deepEqual(readExtract('My title\n\nOne **bold**\nline\n\nTwo\n\n_____', 'My title'), ['One bold line', 'Two']);
});

test('a story without a plain "published" stays in review', () => {
  const statusOf = (status) => toStory({ title: 'T', name: 'N', role: 'R', status }, ['Body']).status;
  assert.equal(statusOf('Published'), 'published');
  assert.equal(statusOf('almost published'), 'review');
  assert.equal(statusOf(undefined), 'review');
});

test('its address comes from the name when none is given', () => {
  assert.equal(slugOf({ name: 'Zoë Núñez' }), 'zoe-nunez');
  assert.deepEqual(missingFields({ title: 'T', name: 'N' }), ['summary', 'published', 'role']);
});
