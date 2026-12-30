import { Text as NativeText, type TextProps as NativeTextProps } from 'react-native';

import { useTheme } from './theme';
import { fontFamily, typography, type ColorName, type TextVariant } from './tokens';

export interface TextProps extends NativeTextProps {
  variant?: TextVariant;
  color?: ColorName;
  /** Alinha algarismos que mudam ou se comparam. Os estilos `metric-*` já ligam. */
  tabular?: boolean;
}

export function Text({
  variant = 'body',
  color = 'ink',
  tabular = variant.startsWith('metric-'),
  style,
  ...props
}: TextProps) {
  const theme = useTheme();
  return (
    <NativeText
      {...(variant === 'title' && { role: 'heading' as const })}
      {...props}
      style={[
        { fontFamily, color: theme.colors[color] },
        typography[variant],
        tabular && { fontVariant: ['tabular-nums'] },
        style,
      ]}
    />
  );
}
