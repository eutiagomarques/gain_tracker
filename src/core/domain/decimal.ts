/** Decimais em pt-BR: vírgula na tela, ponto aceito na digitação. */

export type DecimalPlaces = 0 | 1 | 2;

export function formatDecimal(value: number, maxPlaces: DecimalPlaces): string {
  return String(Number(value.toFixed(maxPlaces))).replace('.', ',');
}

/** Aceita textos incompletos, como "97,", para não brigar com quem ainda está digitando. */
export function isDecimalDraft(text: string, maxPlaces: DecimalPlaces, maxDigits = 4): boolean {
  const fraction = maxPlaces === 0 ? '' : `([.,]\\d{0,${maxPlaces}})?`;
  return new RegExp(`^\\d{0,${maxDigits}}${fraction}$`).test(text);
}

/** Devolve `null` quando o texto ainda não representa um número. */
export function parseDecimal(text: string): number | null {
  if (!/\d/.test(text)) return null;
  const value = Number(text.replace(',', '.'));
  return Number.isFinite(value) ? value : null;
}
