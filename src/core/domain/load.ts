/** Loads are stored as whole grams. Kilograms exist only on screen. */

const GRAMS_PER_KILOGRAM = 1000;

export function gramsToKilograms(grams: number): number {
  return grams / GRAMS_PER_KILOGRAM;
}

export function kilogramsToGrams(kilograms: number): number {
  return Math.round(kilograms * GRAMS_PER_KILOGRAM);
}
