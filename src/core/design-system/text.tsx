import { Text as NativeText, type TextProps as NativeTextProps } from 'react-native';

import { useTheme } from './theme';
import { fontFamily, typography, type ColorName, type TextVariant } from './tokens';

export interface TextProps extends NativeTextProps {
  variant?: TextVariant;
  color?: ColorName;
  /** Aligns digits that change or get compared. `metric-*` variants already do. */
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
      {...((variant === 'title' || variant === 'heading') && { role: 'heading' as const })}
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
