import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { canBook, canBookBeforeFix } from './booking.mjs';

const cases = JSON.parse(readFileSync(new URL('./cases.json', import.meta.url), 'utf8'));
const implementation = process.argv[2] === 'before' ? canBookBeforeFix : canBook;

for (const { freeSeats, expected } of cases) {
  test(`canBook(${freeSeats}) returns ${expected}`, () => {
    assert.equal(implementation(freeSeats), expected);
  });
}
