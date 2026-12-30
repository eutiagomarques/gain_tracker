/** Decimal separator of pt-BR, the only language of the app for now. */
const SEPARATOR = ',';

export function formatDecimal(value: number): string {
  return String(value).replace('.', SEPARATOR);
}

/** Keeps digits and one separator. Accepts "." too, since some keyboards only offer it. */
export function sanitizeDecimal(text: string, maxFractionDigits: number): string {
  const [integer = '', ...rest] = text.replace(/[^\d.,]/g, '').split(/[.,]/);
  if (rest.length === 0 || maxFractionDigits === 0) return integer;
  return `${integer || '0'}${SEPARATOR}${rest.join('').slice(0, maxFractionDigits)}`;
}

/** Expects text that went through sanitizeDecimal. Null means empty. */
export function parseDecimal(text: string): number | null {
  return text === '' ? null : Number(text.replace(SEPARATOR, '.'));
}
