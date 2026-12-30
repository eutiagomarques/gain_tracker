import { useColorScheme } from 'react-native';

import { palettes } from './tokens';

export type ColorName = keyof typeof palettes.light;
type Colors = Readonly<Record<ColorName, string>>;

interface Theme {
  scheme: 'light' | 'dark';
  colors: Colors;
}

/** Follows the system theme. Anything other than dark, including "not set yet", renders light. */
export function useTheme(): Theme {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  return { scheme, colors: palettes[scheme] };
}
