import assert from 'node:assert/strict';
import { test } from 'node:test';
import { plainText, toParts } from './storyText.ts';

test('a Markdown link in a paragraph becomes a link part', () => {
  assert.deepEqual(toParts('He met [Andrew](/stories/andrew/) at [a café](https://example.com/x).'), [
    { text: 'He met ' }, { text: 'Andrew', href: '/stories/andrew/' }, { text: ' at ' },
    { text: 'a café', href: 'https://example.com/x' }, { text: '.' },
  ]);
});

test('text without a link, or with brackets that are not one, stays as it is', () => {
  assert.deepEqual(toParts('Just words [aside] (here).'), [{ text: 'Just words [aside] (here).' }]);
  assert.deepEqual(toParts('[bad](javascript:alert(1))'), [{ text: '[bad](javascript:alert(1))' }]);
});

test('the plain text keeps the words and drops the address', () => {
  assert.equal(plainText('See [her site](https://example.com/).'), 'See her site.');
});
