import * as Haptics from 'expo-haptics';
import Check from 'lucide-react-native/icons/check';
import { Pressable, StyleSheet } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { icon, motion, opacity, stroke } from './metrics';
import { useTheme } from './theme';
import { radius, space, touchTarget } from './tokens';

interface SetCheckProps {
  /** Identify the set: "Concluir série 3". */
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
}

export function SetCheck({ label, checked, onCheckedChange, disabled = false }: SetCheckProps) {
  const { colors } = useTheme();
  const reducedMotion = useReducedMotion();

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
      style={({ pressed }) => [
        styles.target,
        pressed && { opacity: opacity.pressed },
        disabled && { opacity: opacity.disabled },
      ]}
    >
      <Animated.View
        style={[
          styles.box,
          {
            backgroundColor: checked ? colors.brand : 'transparent',
            borderColor: checked ? colors.brand : colors.lineStrong,
            transitionProperty: ['backgroundColor', 'borderColor'],
            transitionDuration: reducedMotion ? 0 : motion.fast,
          },
        ]}
      >
        {checked ? <Check size={icon.sm} strokeWidth={3} color={colors.onBrand} /> : null}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  target: {
    width: touchTarget.workout,
    height: touchTarget.workout,
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    width: space[8],
    height: space[8],
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    borderCurve: 'continuous',
    borderWidth: stroke.check,
  },
});
