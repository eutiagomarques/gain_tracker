import { DefaultTheme, type Theme as NavigationTheme } from 'expo-router/react-navigation';

import { useTheme } from './theme';
import { typography } from './tokens';

const face = (variant: 'body' | 'caption' | 'label' | 'title') =>
  ({ fontFamily: typography[variant].fontFamily, fontWeight: 'normal' }) as const;

const fonts = {
  regular: face('body'),
  medium: face('caption'),
  bold: face('label'),
  heavy: face('title'),
};

/** Maps the tokens to headers, tab bar and screen backgrounds. */
export function useNavigationTheme(): NavigationTheme {
  const { scheme, colors } = useTheme();
  return {
    ...DefaultTheme,
    dark: scheme === 'dark',
    colors: {
      primary: colors.brand,
      background: colors.bg,
      card: colors.surface,
      text: colors.ink,
      border: colors.line,
      notification: colors.danger,
    },
    fonts,
  };
}
