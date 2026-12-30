import { formatDecimal, parseDecimal, sanitizeDecimal } from './decimal';

describe('sanitizeDecimal', () => {
  it.each([
    ['97,5', '97,5'],
    ['97.5', '97,5'],
    ['97,', '97,'],
    [',5', '0,5'],
    ['1,2,3', '1,23'],
    ['1,257', '1,25'],
    ['-10 kg', '10'],
    ['', ''],
  ])('turns "%s" into "%s" with two fraction digits', (typed, expected) => {
    expect(sanitizeDecimal(typed, 2)).toBe(expected);
  });

  it('drops the fraction, not the separator alone, for whole numbers', () => {
    expect(sanitizeDecimal('12,5', 0)).toBe('12');
  });
});

describe('parseDecimal', () => {
  it.each([
    ['', null],
    ['0', 0],
    ['97,', 97],
    ['97,5', 97.5],
  ])('reads "%s" as %s', (text, expected) => {
    expect(parseDecimal(text)).toBe(expected);
  });

  it.each([0, 1.25, 97.5, 140])('reads back the formatted value %s', (value) => {
    expect(parseDecimal(formatDecimal(value))).toBe(value);
  });
});
