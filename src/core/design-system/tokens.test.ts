import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { z } from 'zod';

import { colors, radius, spacing, typography } from './tokens';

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

describe('tokens em código', () => {
  it.each(['light', 'dark'] as const)('cores do tema %s são as do documento', (scheme) => {
    const expected = Object.fromEntries(
      source.color.tokens.map(({ name, value }) => [
        name,
        typeof value === 'string' ? value : value[scheme],
      ]),
    );
    expect(colors[scheme]).toEqual(expected);
  });

  it('tipografia, espaço e raio são os do documento', () => {
    const styles = source.type.groups.flatMap((group) => group.styles);
    expect(typography).toEqual(
      Object.fromEntries(styles.map(({ name, ...style }) => [name, style])),
    );
    expect(spacing).toEqual(byName(source.spacing.tokens));
    expect(radius).toEqual(byName(source.radius.tokens));
  });
});
