import { palettes } from './tokens';

type Color = keyof typeof palettes.light;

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

const TEXT: [Color, Color[]][] = [
  ['ink', ['bg', 'surface', 'sunken', 'brandSoft']],
  ['inkMuted', ['bg', 'surface', 'sunken', 'brandSoft']],
  ['brand', ['bg', 'surface', 'brandSoft']],
  ['danger', ['bg', 'surface']],
  ['active', ['bg', 'surface']],
  ['prInk', ['bg', 'surface', 'brandSoft']],
  ['onBrand', ['brand']],
  ['onPr', ['pr']],
  ['onField', ['field']],
];

describe.each(['light', 'dark'] as const)('%s palette', (scheme) => {
  const colors = palettes[scheme];

  it.each(TEXT)('%s is readable (4.5:1) on its allowed backgrounds', (text, backgrounds) => {
    for (const background of backgrounds) {
      expect(contrast(colors[text], colors[background])).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('control borders are visible (3:1) on bg, surface and sunken', () => {
    for (const background of ['bg', 'surface', 'sunken'] as const) {
      expect(contrast(colors.lineStrong, colors[background])).toBeGreaterThanOrEqual(3);
    }
  });
});
