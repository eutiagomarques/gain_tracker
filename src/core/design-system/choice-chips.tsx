import type { ReactNode } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { Text } from './text';
import { useTheme } from './theme';
import { opacity, radius, spacing, stroke } from './tokens';

export interface ChoiceChipsProps<T> {
  /** Names the group for screen readers. */
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** One line that scrolls sideways, for filters. The default wraps and shows every option. */
  scrollable?: boolean;
}

/** One choice out of a few. */
export function ChoiceChips<T extends string | null>({
  label,
  options,
  value,
  onChange,
  scrollable = false,
}: ChoiceChipsProps<T>) {
  const chips = options.map((option) => (
    <Chip
      key={option.value}
      label={option.label}
      checked={option.value === value}
      onPress={() => onChange(option.value)}
    />
  ));
  return scrollable ? (
    <ScrollRow label={label}>{chips}</ScrollRow>
  ) : (
    <View
      role="radiogroup"
      aria-label={label}
      style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing['space-2'] }}
    >
      {chips}
    </View>
  );
}

function ScrollRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <ScrollView
      horizontal
      role="radiogroup"
      aria-label={label}
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={{ flexGrow: 0 }}
      contentContainerStyle={{
        gap: spacing['space-2'],
        paddingHorizontal: spacing['space-4'],
      }}
    >
      {children}
    </ScrollView>
  );
}

interface ChipProps {
  label: string;
  checked: boolean;
  onPress: () => void;
}

function Chip({ label, checked, onPress }: ChipProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      role="radio"
      aria-label={label}
      aria-checked={checked}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: spacing.touch,
        justifyContent: 'center',
        paddingHorizontal: spacing['space-4'],
        borderRadius: radius['radius-md'],
        borderCurve: 'continuous',
        borderWidth: checked ? stroke.focus : stroke.control,
        borderColor: checked ? colors.brand : colors['line-strong'],
        backgroundColor: checked ? colors['brand-soft'] : 'transparent',
        opacity: pressed ? opacity.pressed : 1,
      })}
    >
      <Text variant="label">{label}</Text>
    </Pressable>
  );
}
