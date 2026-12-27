import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { birthday } from '../app/birthday-content.ts';
import { relationshipDuration } from '../app/memories/duration.ts';
import { bouquets } from '../app/surprises/bouquets.ts';
import { gifts, chapters } from '../app/gifts.ts';

const durationAt = (start, now) => relationshipDuration(start, new Date(now));

test('empty, invalid, and future relationship dates stay uncounted', () => {
  for (const start of ['', 'invalid', '2027-01-01']) assert.equal(durationAt(start, '2026-12-01'), null);
});

test('the duration uses month-end and leap-year calendar anniversaries', () => {
  assert.deepEqual(durationAt('2024-01-31', '2024-02-29T01:02:03Z'), {
    years: 0, months: 1, days: 0, hours: 1, minutes: 2, seconds: 3,
  });
  assert.deepEqual(durationAt('2024-02-29T12:00:00Z', '2025-03-02T13:03:21Z'), {
    years: 1, months: 0, days: 2, hours: 1, minutes: 3, seconds: 21,
  });
});

test('the home gifts have individual chapters and both ending routes exist', () => {
  assert.deepEqual(gifts.map(({ id }) => id), ['letter', 'flowers', 'cake', 'date']);
  for (const id of [...gifts.map(({ id }) => id), 'finale', 'always']) assert.ok(chapters.includes(id));
});

test('the six different bouquets have local assets and meaningful labels', () => {
  assert.equal(new Set(bouquets.map(({ image }) => image)).size, 6);
  for (const { image, alt } of bouquets) {
    assert.ok(existsSync(new URL(`../public${image}`, import.meta.url)));
    assert.ok(alt.length > 10);
  }
});

test('the flower garden and letters have editable messages', () => {
  assert.ok(birthday.reasons.length > 0 && birthday.reasons.every(Boolean));
  assert.equal(birthday.openWhen.length, 7);
  assert.equal(birthday.memories.length, 6);
});
