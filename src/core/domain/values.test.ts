import * as fc from 'fast-check';

import { gramsToKilograms, kilogramsToGrams } from './load';
import { normalizeText } from './search-text';
import { createUuidV7 } from './uuid';

const maxTimestamp = 2 ** 48 - 1;
const randomBytes = fc.uint8Array({ minLength: 10, maxLength: 16 });

describe('load', () => {
  it('stores whole grams even when the kilograms are not exact in binary', () => {
    expect(kilogramsToGrams(1.1)).toBe(1100);
    expect(kilogramsToGrams(0.29)).toBe(290);
    expect(gramsToKilograms(97_500)).toBe(97.5);
  });

  it('never loses a gram on the way to the screen and back', () => {
    void fc.assert(
      fc.property(fc.nat(9_999_999), (grams) => {
        expect(kilogramsToGrams(gramsToKilograms(grams))).toBe(grams);
      }),
    );
  });
});

describe('UUIDv7', () => {
  it('matches the RFC 9562 example', () => {
    const random = Uint8Array.from([0x0c, 0xc3, 0x18, 0xc4, 0xdc, 0x0c, 0x0c, 0x07, 0x39, 0x8f]);
    expect(createUuidV7(0x017f22e279b0, random)).toBe('017f22e2-79b0-7cc3-98c4-dc0c0c07398f');
  });

  it('is well formed for any time and randomness', () => {
    void fc.assert(
      fc.property(fc.nat(maxTimestamp), randomBytes, (time, random) => {
        expect(createUuidV7(time, random)).toMatch(
          /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        );
      }),
    );
  });

  it('sorts by creation time', () => {
    void fc.assert(
      fc.property(fc.nat(maxTimestamp - 1), randomBytes, randomBytes, (time, a, b) => {
        expect(createUuidV7(time, a) < createUuidV7(time + 1, b)).toBe(true);
      }),
    );
  });

  it('refuses too little randomness', () => {
    expect(() => createUuidV7(0, new Uint8Array(9))).toThrow(RangeError);
  });
});

it('normalizeText ignores accents, case and extra spaces', () => {
  expect(normalizeText('  Tríceps   Testa ')).toBe('triceps testa');
  expect(normalizeText('ELEVAÇÃO PÉLVICA')).toBe('elevacao pelvica');
});
