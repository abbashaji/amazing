import { canonicalize, contentHash } from './codec.mjs';

const FIELDS = 'epochSeconds,startTime,version';

export async function verifyGenesis(record, expectedHash) {
  let snapshot;
  try {
    // validate and hash one plain copy, so the checked fields are the hashed fields
    snapshot = JSON.parse(canonicalize(record));
  } catch {
    return false;
  }
  if (snapshot === null || typeof snapshot !== 'object') return false;
  if (Object.keys(snapshot).sort().join() !== FIELDS) return false;
  const { startTime, epochSeconds } = snapshot;
  if (!Number.isSafeInteger(startTime)) return false;
  if (!Number.isSafeInteger(epochSeconds) || epochSeconds <= 0) return false;
  return (await contentHash(snapshot)) === expectedHash;
}
