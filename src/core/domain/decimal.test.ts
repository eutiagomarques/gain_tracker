import { formatDecimal, isDecimalDraft, parseDecimal } from './decimal';

describe('formatDecimal', () => {
  it.each([
    [100, 2, '100'],
    [97.5, 2, '97,5'],
    [11.25, 2, '11,25'],
    [0, 2, '0'],
    [8, 0, '8'],
  ] as const)('mostra %p com até %p casas como %p', (value, places, expected) => {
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
  ])('lê %p como %p', (text, expected) => {
    expect(parseDecimal(text)).toBe(expected);
  });

  it('recupera todo valor que formatDecimal escreve, em passos de 0,25', () => {
    for (let quarter = 0; quarter <= 4000; quarter += 1) {
      const value = quarter / 4;
      expect(parseDecimal(formatDecimal(value, 2))).toBe(value);
    }
  });
});

describe('isDecimalDraft', () => {
  it('aceita digitação incompleta', () => {
    expect(isDecimalDraft('', 2)).toBe(true);
    expect(isDecimalDraft('97,', 2)).toBe(true);
  });

  it('recusa casas a mais, dois separadores e letras', () => {
    expect(isDecimalDraft('97,555', 2)).toBe(false);
    expect(isDecimalDraft('9,7,5', 2)).toBe(false);
    expect(isDecimalDraft('9a', 2)).toBe(false);
  });

  it('recusa separador em campo inteiro', () => {
    expect(isDecimalDraft('8,', 0)).toBe(false);
  });
});
