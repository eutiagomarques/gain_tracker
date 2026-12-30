/** pt-BR decimals: comma on screen, dot accepted while typing. */

export type DecimalPlaces = 0 | 1 | 2;

export function formatDecimal(value: number, maxPlaces: DecimalPlaces): string {
  return String(Number(value.toFixed(maxPlaces))).replace('.', ',');
}

/** Accepts unfinished text such as "97,", so it does not fight someone still typing. */
export function isDecimalDraft(text: string, maxPlaces: DecimalPlaces, maxDigits = 4): boolean {
  const fraction = maxPlaces === 0 ? '' : `([.,]\\d{0,${maxPlaces}})?`;
  return new RegExp(`^\\d{0,${maxDigits}}${fraction}$`).test(text);
}

/** `null` while the text does not represent a number yet. */
export function parseDecimal(text: string): number | null {
  if (!/\d/.test(text)) return null;
  const value = Number(text.replace(',', '.'));
  return Number.isFinite(value) ? value : null;
}
