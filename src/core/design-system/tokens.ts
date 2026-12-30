/**
 * Typed mirror of `docs/design-tokens.json`. The test next to it fails on any difference.
 * The only file in the app with literal colors and measurements.
 */

const light = {
  bg: '#eef1ee',
  surface: '#ffffff',
  sunken: '#dfe5e0',
  line: '#cbd3cd',
  'line-strong': '#6f7b74',
  ink: '#141a17',
  'ink-muted': '#4f5a54',
  brand: '#0b7044',
  'on-brand': '#ffffff',
  'brand-soft': '#d5ebdf',
  pr: '#f2b705',
  'on-pr': '#1d1600',
  'pr-ink': '#735000',
  active: '#1c58b3',
  danger: '#b3261e',
  field: '#0b5e3b',
  'on-field': '#f4f7f4',
  'plate-25': '#c8322b',
  'plate-20': '#1f5fbf',
  'plate-15': '#f2b705',
  'plate-10': '#148a57',
  'plate-5': '#f7f8f6',
  'plate-edge': '#141a17',
};

export type ColorName = keyof typeof light;
export type ColorScheme = 'light' | 'dark';

const dark: Record<ColorName, string> = {
  bg: '#101412',
  surface: '#1a201d',
  sunken: '#0a0d0b',
  line: '#303934',
  'line-strong': '#7f8c85',
  ink: '#f1f4f1',
  'ink-muted': '#a9b4ad',
  brand: '#3fc487',
  'on-brand': '#06210f',
  'brand-soft': '#17382a',
  pr: '#f7c52b',
  'on-pr': '#1d1600',
  'pr-ink': '#f7c52b',
  active: '#86b4ff',
  danger: '#ff9085',
  field: '#0b5e3b',
  'on-field': '#f4f7f4',
  'plate-25': '#c8322b',
  'plate-20': '#1f5fbf',
  'plate-15': '#f2b705',
  'plate-10': '#148a57',
  'plate-5': '#f7f8f6',
  'plate-edge': '#aab4ae',
};

export const colors: Record<ColorScheme, Record<ColorName, string>> = { light, dark };

export const fontFamily = 'Archivo';

export const typography = {
  'metric-xl': { fontSize: 56, lineHeight: 56, fontWeight: 800, letterSpacing: -1 },
  'metric-lg': { fontSize: 32, lineHeight: 36, fontWeight: 700, letterSpacing: -0.5 },
  'metric-md': { fontSize: 20, lineHeight: 24, fontWeight: 700 },
  title: { fontSize: 24, lineHeight: 30, fontWeight: 700 },
  heading: { fontSize: 18, lineHeight: 24, fontWeight: 600 },
  body: { fontSize: 16, lineHeight: 24, fontWeight: 400 },
  label: { fontSize: 14, lineHeight: 20, fontWeight: 600 },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: 500 },
} as const;

export type TextVariant = keyof typeof typography;

export const spacing = {
  'space-1': 4,
  'space-2': 8,
  'space-3': 12,
  'space-4': 16,
  'space-6': 24,
  'space-8': 32,
  touch: 48,
  'touch-workout': 56,
} as const;

export const radius = {
  'radius-sm': 4,
  'radius-md': 10,
  'radius-lg': 16,
} as const;

/** Measurements from `docs/DESIGN.md` that are not in the JSON. */
export const stroke = { control: 1.5, focus: 2, icon: 2 } as const;
export const iconSize = { sm: 20, md: 24 } as const;
export const setCheckSize = 32;
export const motion = { setComplete: 150 } as const;
export const opacity = { pressed: 0.75, disabled: 0.4 } as const;

/** `touch` in general, `touch-workout` on screens used during a set. */
export type TouchSize = 'touch' | 'touch-workout';
