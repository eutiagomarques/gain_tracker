import { useColorScheme } from 'react-native';

import { colors, type ColorName, type ColorScheme } from './tokens';

export interface Theme {
  scheme: ColorScheme;
  colors: Record<ColorName, string>;
}

/** O tema segue o sistema. */
export function useTheme(): Theme {
  const scheme: ColorScheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  return { scheme, colors: colors[scheme] };
}
