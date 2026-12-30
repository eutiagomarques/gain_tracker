import { Text as NativeText, type TextProps as NativeTextProps } from 'react-native';

import { type ColorName, useTheme } from './theme';
import { typography } from './tokens';

export type TextVariant = keyof typeof typography;

interface TextProps extends Omit<NativeTextProps, 'allowFontScaling'> {
  variant?: TextVariant;
  color?: ColorName;
  /** Fixed-width digits. Metric variants already have them. */
  tabular?: boolean;
}

const HEADINGS: readonly TextVariant[] = ['title', 'heading'];

export function Text({
  variant = 'body',
  color = 'ink',
  tabular = false,
  style,
  ...props
}: TextProps) {
  const { colors } = useTheme();
  return (
    <NativeText
      {...(HEADINGS.includes(variant) && { role: 'heading' })}
      {...props}
      style={[
        typography[variant],
        { color: colors[color] },
        tabular && { fontVariant: ['tabular-nums'] },
        style,
      ]}
    />
  );
}
