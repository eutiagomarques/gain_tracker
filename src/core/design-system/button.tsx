import type { LucideIcon } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, type StyleProp, StyleSheet, type ViewStyle } from 'react-native';

import { icon as iconMetrics, opacity, stroke } from './metrics';
import { Text } from './text';
import { type ColorName, useTheme } from './theme';
import { radius, space, touchTarget } from './tokens';

type ButtonVariant = 'primary' | 'secondary' | 'destructive';

interface ButtonProps {
  label: string;
  onPress: () => void;
  /** One primary button per screen. */
  variant?: ButtonVariant;
  /** Use "workout" on screens operated during a set. */
  size?: keyof typeof touchTarget;
  icon?: LucideIcon;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

const APPEARANCE: Record<
  ButtonVariant,
  { content: ColorName; background?: ColorName; border?: ColorName }
> = {
  primary: { content: 'onBrand', background: 'brand' },
  secondary: { content: 'ink', border: 'lineStrong' },
  // Never filled with danger. Pair it with an icon and a confirmation.
  destructive: { content: 'danger' },
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'min',
  icon: Icon,
  disabled = false,
  style,
}: ButtonProps) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);
  const { content, background, border } = APPEARANCE[variant];

  return (
    <Pressable
      role="button"
      aria-label={label}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [
        styles.base,
        { minHeight: touchTarget[size] },
        background && { backgroundColor: colors[background] },
        border && { borderColor: colors[border] },
        focused && { ...styles.focused, outlineColor: colors.brand },
        pressed && { opacity: opacity.pressed },
        disabled && { opacity: opacity.disabled },
        style,
      ]}
    >
      {Icon ? (
        <Icon size={iconMetrics.sm} strokeWidth={iconMetrics.strokeWidth} color={colors[content]} />
      ) : null}
      <Text variant="label" color={content} style={styles.label}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space[2],
    paddingHorizontal: space[4],
    paddingVertical: space[2],
    borderRadius: radius.md,
    borderCurve: 'continuous',
    borderWidth: stroke.control,
    borderColor: 'transparent',
  },
  focused: { outlineWidth: stroke.focus, outlineOffset: stroke.focus, outlineStyle: 'solid' },
  label: { flexShrink: 1, textAlign: 'center' },
});
