import { test } from 'node:test';
import assert from 'node:assert/strict';
import { epochAt, epochBounds } from '../src/epoch.mjs';

const START = 1_700_000_000;
const MAX = Number.MAX_SAFE_INTEGER;

test('default epoch length is 86400 seconds', () => {
  assert.equal(epochAt(START, START), 0);
  assert.equal(epochAt(START + 86399, START), 0);
  assert.equal(epochAt(START + 86400, START), 1);
  assert.deepEqual(epochBounds(0, START), { start: START, end: START + 86400 });
});

test('start is inclusive and end is exclusive', () => {
  const { start, end } = epochBounds(3, START, 60);
  assert.deepEqual({ start, end }, { start: START + 180, end: START + 240 });
  assert.equal(epochAt(start, START, 60), 3);
  assert.equal(epochAt(end - 1, START, 60), 3);
  assert.equal(epochAt(end, START, 60), 4);
});

test('large values stay exact', () => {
  assert.equal(epochAt(MAX - 1, 0, MAX), 0);
  assert.equal(epochAt(MAX, 0, MAX), 1);
  assert.equal(epochAt(MAX, 0, 1), MAX);
});

test('times before startTime throw', () => {
  assert.throws(() => epochAt(START - 1, START), RangeError);
});

test('invalid inputs throw', () => {
  const bad = [-1, 1.5, NaN, Infinity, MAX + 1, '10', null, undefined, 10n];
  for (const value of bad) {
    assert.throws(() => epochAt(value, 0, 60), RangeError);
    assert.throws(() => epochAt(100, value, 60), RangeError);
    assert.throws(() => epochBounds(value, 0, 60), RangeError);
    assert.throws(() => epochBounds(0, value, 60), RangeError);
  }
  // undefined selects the default length, so it is not invalid here.
  for (const value of [...bad.filter((v) => v !== undefined), 0]) {
    assert.throws(() => epochAt(100, 0, value), RangeError);
    assert.throws(() => epochBounds(0, 0, value), RangeError);
  }
});

test('bounds beyond the safe integer range throw', () => {
  assert.throws(() => epochBounds(MAX, 0, 2), RangeError);
  assert.throws(() => epochBounds(0, MAX, 1), RangeError);
});
