import { formatDecimal, isDecimalDraft, parseDecimal } from './decimal';

describe('formatDecimal', () => {
  it.each([
    [100, 2, '100'],
    [97.5, 2, '97,5'],
    [11.25, 2, '11,25'],
    [0, 2, '0'],
    [8, 0, '8'],
  ] as const)('shows %p with up to %p places as %p', (value, places, expected) => {
    expect(formatDecimal(value, places)).toBe(expected);
  });
});

describe('parseDecimal', () => {
  it.each([
    ['97,5', 97.5],
    ['97.5', 97.5],
    ['97,', 97],
    [',5', 0.5],
    ['0', 0],
    ['', null],
    [',', null],
  ])('reads %p as %p', (text, expected) => {
    expect(parseDecimal(text)).toBe(expected);
  });

  it('reads back every value formatDecimal writes, in 0.25 steps', () => {
    for (let quarter = 0; quarter <= 4000; quarter += 1) {
      const value = quarter / 4;
      expect(parseDecimal(formatDecimal(value, 2))).toBe(value);
    }
  });
});

describe('isDecimalDraft', () => {
  it('accepts unfinished typing', () => {
    expect(isDecimalDraft('', 2)).toBe(true);
    expect(isDecimalDraft('97,', 2)).toBe(true);
  });

  it('rejects extra places, two separators and letters', () => {
    expect(isDecimalDraft('97,555', 2)).toBe(false);
    expect(isDecimalDraft('9,7,5', 2)).toBe(false);
    expect(isDecimalDraft('9a', 2)).toBe(false);
  });

  it('rejects a separator in a whole number field', () => {
    expect(isDecimalDraft('8,', 0)).toBe(false);
  });
});
