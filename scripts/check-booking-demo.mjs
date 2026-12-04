import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

const result = spawnSync(process.execPath, ['--test-reporter=tap', 'examples/booking/booking.test.mjs', 'before'], {
  encoding: 'utf8',
});

assert.ifError(result.error);
assert.equal(result.status, 1, result.stderr);
assert.match(result.stdout, /not ok 1 - canBook\(0\) returns false/);
assert.match(result.stdout, /# pass 2/);
assert.match(result.stdout, /# fail 1/);
console.log('The before-fix demo fails only the zero-seat check.');
