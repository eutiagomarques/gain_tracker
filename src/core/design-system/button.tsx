import type { LucideIcon } from 'lucide-react-native';
import { useState } from 'react';
import { ActivityIndicator, Pressable, type PressableProps } from 'react-native';

import { Text } from './text';
import { useTheme } from './theme';
import {
  iconSize,
  opacity,
  radius,
  spacing,
  stroke,
  type ColorName,
  type TouchSize,
} from './tokens';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface ButtonAppearance {
  text: ColorName;
  background?: ColorName;
  border?: ColorName;
}

const appearances: Record<ButtonVariant, ButtonAppearance> = {
  primary: { text: 'on-brand', background: 'brand' },
  secondary: { text: 'ink', border: 'line-strong' },
  ghost: { text: 'ink' },
  danger: { text: 'danger' },
};

interface BaseProps extends Pick<PressableProps, 'onPress' | 'style' | 'testID'> {
  label: string;
  size?: TouchSize;
  disabled?: boolean;
  loading?: boolean;
  accessibilityHint?: string;
}

/** One `primary` per screen. `danger` requires an icon, because color alone is not enough. */
export type ButtonProps = BaseProps &
  (
    | { variant?: Exclude<ButtonVariant, 'danger'>; icon?: LucideIcon }
    | { variant: 'danger'; icon: LucideIcon }
  );

export function Button({
  label,
  variant = 'primary',
  icon: Icon,
  size = 'touch',
  disabled = false,
  loading = false,
  style,
  ...props
}: ButtonProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  const { text, background, border } = appearances[variant];
  const inactive = disabled || loading;

  return (
    <Pressable
      {...props}
      role="button"
      aria-label={label}
      aria-disabled={inactive}
      aria-busy={loading}
      disabled={inactive}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={(state) => [
        {
          minHeight: spacing[size],
          minWidth: spacing[size],
          paddingHorizontal: spacing['space-4'],
          paddingVertical: spacing['space-2'],
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: spacing['space-2'],
          borderRadius: radius['radius-md'],
          borderCurve: 'continuous',
          borderWidth: stroke.control,
          borderColor: border ? theme.colors[border] : 'transparent',
          opacity: disabled ? opacity.disabled : state.pressed ? opacity.pressed : 1,
        },
        background && { backgroundColor: theme.colors[background] },
        focused && {
          outlineColor: theme.colors.brand,
          outlineOffset: stroke.focus,
          outlineStyle: 'solid',
          outlineWidth: stroke.focus,
        },
        typeof style === 'function' ? style(state) : style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors[text]} />
      ) : (
        Icon && <Icon size={iconSize.sm} strokeWidth={stroke.icon} color={theme.colors[text]} />
      )}
      <Text variant="label" color={text} style={{ flexShrink: 1, textAlign: 'center' }}>
        {label}
      </Text>
    </Pressable>
  );
}
