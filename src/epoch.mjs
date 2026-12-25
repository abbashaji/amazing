// Pure epoch arithmetic over integer Unix seconds. Never reads the system clock.
// An epoch covers [start, end): start inclusive, end exclusive.

const DEFAULT_EPOCH_SECONDS = 86400;

function requireInteger(value, name, min) {
  if (!Number.isSafeInteger(value) || value < min) {
    throw new RangeError(`${name} must be a safe integer >= ${min}`);
  }
}

export function epochAt(now, startTime, epochSeconds = DEFAULT_EPOCH_SECONDS) {
  requireInteger(now, 'now', 0);
  requireInteger(startTime, 'startTime', 0);
  requireInteger(epochSeconds, 'epochSeconds', 1);
  if (now < startTime) throw new RangeError('now is before startTime');
  const elapsed = now - startTime;
  // Subtracting the remainder first keeps the division exact for large values.
  return (elapsed - (elapsed % epochSeconds)) / epochSeconds;
}

export function epochBounds(index, startTime, epochSeconds = DEFAULT_EPOCH_SECONDS) {
  requireInteger(index, 'index', 0);
  requireInteger(startTime, 'startTime', 0);
  requireInteger(epochSeconds, 'epochSeconds', 1);
  const start = startTime + index * epochSeconds;
  const end = start + epochSeconds;
  if (!Number.isSafeInteger(end)) {
    throw new RangeError('epoch bounds exceed the safe integer range');
  }
  return { start, end };
}
