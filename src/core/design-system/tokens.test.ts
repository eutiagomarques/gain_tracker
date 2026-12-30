import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { z } from 'zod';

import { colors, radius, spacing, typography, type ColorName } from './tokens';

const px = z
  .string()
  .regex(/^-?[\d.]+px$/)
  .transform(Number.parseFloat);
const lengths = z.object({ tokens: z.array(z.object({ name: z.string(), value: px })) });

const source = z
  .object({
    color: z.object({
      tokens: z.array(
        z.object({
          name: z.string(),
          value: z.union([z.string(), z.object({ light: z.string(), dark: z.string() })]),
        }),
      ),
    }),
    type: z.object({
      groups: z.array(
        z.object({
          styles: z.array(
            z.object({
              name: z.string(),
              fontSize: px,
              lineHeight: px,
              fontWeight: z.number(),
              letterSpacing: px.optional(),
            }),
          ),
        }),
      ),
    }),
    spacing: lengths,
    radius: lengths,
  })
  .parse(JSON.parse(readFileSync(join(process.cwd(), 'docs/design-tokens.json'), 'utf8')));

const byName = (tokens: { name: string; value: number }[]) =>
  Object.fromEntries(tokens.map(({ name, value }) => [name, value]));

describe('tokens in code', () => {
  it.each(['light', 'dark'] as const)('%s colors match the document', (scheme) => {
    const expected = Object.fromEntries(
      source.color.tokens.map(({ name, value }) => [
        name,
        typeof value === 'string' ? value : value[scheme],
      ]),
    );
    expect(colors[scheme]).toEqual(expected);
  });

  it('typography, spacing and radius match the document', () => {
    const styles = source.type.groups.flatMap((group) => group.styles);
    expect(typography).toEqual(
      Object.fromEntries(styles.map(({ name, ...style }) => [name, style])),
    );
    expect(spacing).toEqual(byName(source.spacing.tokens));
    expect(radius).toEqual(byName(source.radius.tokens));
  });
});

function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((start) => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [dark = 0, light = 0] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}

const readableOn: [ColorName, ColorName[]][] = [
  ['ink', ['bg', 'surface', 'sunken', 'brand-soft']],
  ['ink-muted', ['bg', 'surface', 'sunken', 'brand-soft']],
  ['brand', ['bg', 'surface', 'brand-soft']],
  ['danger', ['bg', 'surface']],
  ['active', ['bg', 'surface']],
  ['pr-ink', ['bg', 'surface', 'brand-soft']],
  ['on-brand', ['brand']],
  ['on-pr', ['pr']],
  ['on-field', ['field']],
];

describe.each(['light', 'dark'] as const)('%s contrast', (scheme) => {
  const palette = colors[scheme];

  it.each(readableOn)('%s is readable (4.5:1) on its allowed backgrounds', (text, backgrounds) => {
    for (const background of backgrounds) {
      expect(contrast(palette[text], palette[background])).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('control borders are visible (3:1) on bg, surface and sunken', () => {
    for (const background of ['bg', 'surface', 'sunken'] as const) {
      expect(contrast(palette['line-strong'], palette[background])).toBeGreaterThanOrEqual(3);
    }
  });
});
