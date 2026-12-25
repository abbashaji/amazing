import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { verifyGenesis } from '../src/genesis.mjs';

const sha256 = (text) => createHash('sha256').update(text).digest('hex');
const record = { version: 1, startTime: 1800000000, epochSeconds: 86400 };
const hash = sha256('{"epochSeconds":86400,"startTime":1800000000,"version":1}');

test('accepts the genuine record', async () => {
  assert.equal(await verifyGenesis(record, hash), true);
});

test('rejects a tampered field', async () => {
  for (const change of [{ version: 2 }, { startTime: 1800000001 }, { epochSeconds: 1 }]) {
    assert.equal(await verifyGenesis({ ...record, ...change }, hash), false);
  }
});

test('rejects an extra field even when the hash matches it', async () => {
  const extraHash = sha256('{"admin":"me","epochSeconds":86400,"startTime":1800000000,"version":1}');
  assert.equal(await verifyGenesis({ ...record, admin: 'me' }, extraHash), false);
});

test('rejects a missing field even when the hash matches it', async () => {
  const shortHash = sha256('{"epochSeconds":86400,"startTime":1800000000}');
  assert.equal(await verifyGenesis({ startTime: 1800000000, epochSeconds: 86400 }, shortHash), false);
});

test('rejects invalid values even when the hash matches them', async () => {
  for (const [startTime, epochSeconds] of [['1800000000', 86400], [1800000000, 0], [1800000000, -1], [1800000000, '1']]) {
    const bad = { version: 1, startTime, epochSeconds };
    const badHash = sha256(
      `{"epochSeconds":${JSON.stringify(epochSeconds)},"startTime":${JSON.stringify(startTime)},"version":1}`,
    );
    assert.equal(await verifyGenesis(bad, badHash), false);
  }
});

test('returns false for input that cannot be encoded', async () => {
  for (const bad of [undefined, null, 1, { ...record, startTime: 1.5 }]) {
    assert.equal(await verifyGenesis(bad, hash), false);
  }
});
