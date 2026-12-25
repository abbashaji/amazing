import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { canonicalize, contentHash } from '../src/codec.mjs';

test('sorts keys at every depth, including integer-like keys', () => {
  assert.equal(
    canonicalize({ b: [{ z: 1, a: null }], 2: true, 10: false, a: 'x' }),
    '{"10":false,"2":true,"a":"x","b":[{"a":null,"z":1}]}',
  );
});

test('accepts null-prototype objects, __proto__ keys and shared references', () => {
  const bare = Object.assign(Object.create(null), { a: 1 });
  assert.equal(canonicalize([bare, bare]), '[{"a":1},{"a":1}]');
  assert.equal(canonicalize(JSON.parse('{"__proto__":1}')), '{"__proto__":1}');
  assert.equal(canonicalize(-0), '0');
});

test('rejects everything outside the accepted set', () => {
  const cycle = {};
  cycle.self = cycle;
  const extra = [1];
  extra.x = 2;
  const bad = [
    undefined, 1.5, NaN, Infinity, 2 ** 53, 1n, Symbol('s'), () => 1,
    new Date(0), new Map(), new Uint8Array(1), new (class A {})(),
    [undefined], new Array(1), extra, cycle, { a: undefined },
    { [Symbol('k')]: 1 }, { get a() { return 1; } },
    Object.defineProperty({}, 'h', { value: 1 }),
  ];
  for (const value of bad) assert.throws(() => canonicalize(value), TypeError);
});

test('hash is SHA-256 hex of the UTF-8 canonical bytes', async () => {
  const value = { b: 'é€😀', a: 1 };
  const expected = createHash('sha256').update('{"a":1,"b":"é€😀"}', 'utf8').digest('hex');
  assert.equal(await contentHash(value), expected);
  assert.equal(await contentHash({ a: 1, b: 'é€😀' }), expected);
});

test('distinct lone surrogates get distinct ids', async () => {
  assert.notEqual(await contentHash('\ud800'), await contentHash('\ud801'));
});

test('contentHash rejects unsupported values', async () => {
  await assert.rejects(contentHash(1.5), TypeError);
});
