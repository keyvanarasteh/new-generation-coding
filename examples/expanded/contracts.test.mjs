import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { contracts } from './contracts.mjs';

const suites = JSON.parse(readFileSync(new URL('./cases.json', import.meta.url), 'utf8'));

test('every fixture suite resolves to exactly one executable contract', () => {
  const fixtureIds = suites.map((suite) => suite.fixtureId);
  assert.equal(new Set(fixtureIds).size, fixtureIds.length);
  assert.deepEqual([...fixtureIds].sort(), Object.keys(contracts).sort());
});

for (const suite of suites) {
  for (const item of suite.cases) {
    test(`${suite.fixtureId} · ${item.caseId}`, () => {
      const execute = () => contracts[suite.fixtureId](item.input);
      assert.notEqual(Object.hasOwn(item, 'expected'), Object.hasOwn(item, 'expectedError'));
      if (item.expectedError) {
        assert.throws(execute, { name: 'TypeError', message: item.expectedError });
      } else {
        assert.deepEqual(execute(), item.expected);
      }
    });
  }
}
