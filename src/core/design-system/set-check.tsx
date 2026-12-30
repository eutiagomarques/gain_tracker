import * as Haptics from 'expo-haptics';
import Check from 'lucide-react-native/icons/check';
import { useEffect } from 'react';
import { Pressable, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { useTheme } from './theme';
import {
  iconSize,
  motion,
  opacity,
  radius,
  setCheckSize,
  spacing,
  stroke,
  type TouchSize,
} from './tokens';

export interface SetCheckProps {
  /** Announced by screen readers: "Concluir série 4". */
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  size?: TouchSize;
  disabled?: boolean;
}

export function SetCheck({
  label,
  checked,
  onCheckedChange,
  size = 'touch-workout',
  disabled = false,
}: SetCheckProps) {
  const theme = useTheme();
  const progress = useSharedValue(checked ? 1 : 0);

  useEffect(() => {
    // With reduced motion on, Reanimated jumps straight to the final state.
    progress.set(withTiming(checked ? 1 : 0, { duration: motion.setComplete }));
  }, [checked, progress]);

  const fillStyle = useAnimatedStyle(() => ({ opacity: progress.get() }));

  const handlePress = () => {
    if (!checked) {
      // Feedback only: devices without a haptic engine reject, and that must not affect the set.
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => undefined);
    }
    onCheckedChange(!checked);
  };

  return (
    <Pressable
      role="checkbox"
      aria-label={label}
      aria-checked={checked}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={handlePress}
      style={({ pressed }) => ({
        minWidth: spacing[size],
        minHeight: spacing[size],
        alignItems: 'center',
        justifyContent: 'center',
        opacity: disabled ? opacity.disabled : pressed ? opacity.pressed : 1,
      })}
    >
      <View
        style={{
          width: setCheckSize,
          height: setCheckSize,
          borderRadius: radius['radius-md'],
          borderCurve: 'continuous',
          borderWidth: stroke.focus,
          borderColor: checked ? theme.colors.brand : theme.colors['line-strong'],
          overflow: 'hidden',
        }}
      >
        <Animated.View
          style={[
            {
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: theme.colors.brand,
            },
            fillStyle,
          ]}
        >
          <Check size={iconSize.sm} strokeWidth={stroke.icon} color={theme.colors['on-brand']} />
        </Animated.View>
      </View>
    </Pressable>
  );
}
