export const UUID_RANDOM_BYTES = 10;

/** UUIDv7: the time comes first, so ids created on the device sort by creation. */
export function createUuidV7(timestampMs: number, random: Uint8Array): string {
  if (random.length < UUID_RANDOM_BYTES) throw new RangeError('UUIDv7 needs 10 random bytes');

  const time = timestampMs.toString(16).padStart(12, '0');
  const bytes = Array.from(random.subarray(0, UUID_RANDOM_BYTES), (byte, index) => {
    if (index === 0) return (byte & 0x0f) | 0x70; // version 7
    if (index === 2) return (byte & 0x3f) | 0x80; // RFC 9562 variant
    return byte;
  });
  const hex = time + bytes.map((byte) => byte.toString(16).padStart(2, '0')).join('');

  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20),
  ].join('-');
}
