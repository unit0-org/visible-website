import assert from 'node:assert/strict';
import { test } from 'node:test';
import { eventLabel } from './eventLabel.ts';

test('the hour is the one the feed states, whatever the machine’s zone data says', () => {
  const at = (offset) => eventLabel({ start: `2027-01-14T17:00:00${offset}`, timezone: 'America/Vancouver' });
  assert.match(at('-07:00'), /^Thursday, January 14 at 5:00\sp\.m\., Vancouver time$/);
  assert.equal(at('-07:00'), at('-08:00'));
});
