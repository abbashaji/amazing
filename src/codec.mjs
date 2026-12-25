// Canonical encoding: JSON without whitespace, object keys sorted by UTF-16 code units.
// Anything JSON would drop, coerce or reorder is rejected. -0 encodes as 0.

function fail(what) {
  throw new TypeError(`canonicalize: unsupported ${what}`);
}

function read(object, key) {
  const d = Object.getOwnPropertyDescriptor(object, key);
  if (!d || !d.enumerable || !('value' in d)) fail('property (hole, hidden or accessor)');
  return d.value;
}

function encode(value, open) {
  if (value === null || typeof value === 'boolean' || typeof value === 'string') {
    return JSON.stringify(value);
  }
  if (typeof value === 'number') {
    return Number.isSafeInteger(value) ? String(value) : fail('number');
  }
  if (typeof value !== 'object') fail(typeof value);
  if (open.has(value)) fail('cycle');

  const proto = Object.getPrototypeOf(value);
  const isArray = Array.isArray(value);
  if (isArray ? proto !== Array.prototype : proto !== Object.prototype && proto !== null) {
    fail('object type');
  }

  open.add(value);
  let out;
  if (isArray) {
    // own keys of a dense, unadorned array: every index plus 'length'
    if (Reflect.ownKeys(value).length !== value.length + 1) fail('array shape');
    const items = [];
    for (let i = 0; i < value.length; i++) items.push(encode(read(value, i), open));
    out = `[${items.join(',')}]`;
  } else {
    const keys = Reflect.ownKeys(value);
    if (keys.some((k) => typeof k === 'symbol')) fail('symbol key');
    const members = keys.sort().map((k) => `${JSON.stringify(k)}:${encode(read(value, k), open)}`);
    out = `{${members.join(',')}}`;
  }
  open.delete(value);
  return out;
}

export function canonicalize(value) {
  return encode(value, new Set());
}

export async function contentHash(value) {
  const bytes = new TextEncoder().encode(canonicalize(value));
  const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}
