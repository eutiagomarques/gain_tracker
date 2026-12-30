import { useState } from 'react';
import { type StyleProp, StyleSheet, TextInput, View, type ViewStyle } from 'react-native';

import { formatDecimal, parseDecimal, sanitizeDecimal } from '@/core/i18n/decimal';

import { opacity, stroke } from './metrics';
import { Text } from './text';
import { useTheme } from './theme';
import { radius, space, touchTarget, typography } from './tokens';

interface NumberFieldProps {
  /** Include the unit: "Carga (kg)". */
  label: string;
  /** In the unit shown to the user. The caller converts to and from grams. */
  value: number | null;
  onChangeValue: (value: number | null) => void;
  /** Zero for whole numbers, such as repetitions. */
  maxFractionDigits?: number;
  /** Hides the label visually, for tables with column headers. Screen readers still get it. */
  labelHidden?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

const MAX_LENGTH = 7;

export function NumberField({
  label,
  value,
  onChangeValue,
  maxFractionDigits = 0,
  labelHidden = false,
  disabled = false,
  style,
}: NumberFieldProps) {
  const { colors } = useTheme();
  // Holds what is being typed, such as "97,", which has no numeric equivalent. Null when idle.
  const [draft, setDraft] = useState<string | null>(null);
  const formatted = value === null ? '' : formatDecimal(value);

  const handleChangeText = (text: string) => {
    const next = sanitizeDecimal(text, maxFractionDigits);
    setDraft(next);
    onChangeValue(parseDecimal(next));
  };

  return (
    <View style={[styles.container, style]}>
      {labelHidden ? null : (
        <Text variant="caption" color="inkMuted" aria-hidden>
          {label}
        </Text>
      )}
      <TextInput
        aria-label={label}
        aria-disabled={disabled}
        editable={!disabled}
        value={draft ?? formatted}
        onChangeText={handleChangeText}
        onFocus={() => setDraft(formatted)}
        onBlur={() => setDraft(null)}
        keyboardType={maxFractionDigits > 0 ? 'decimal-pad' : 'number-pad'}
        maxLength={MAX_LENGTH}
        selectTextOnFocus
        cursorColor={colors.brand}
        selectionColor={colors.brand}
        style={[
          styles.input,
          {
            color: colors.ink,
            backgroundColor: colors.sunken,
            borderColor: draft === null ? colors.sunken : colors.brand,
          },
          disabled && { opacity: opacity.disabled },
        ]}
      />
    </View>
  );
}

// Line height is left out: on iOS it pushes TextInput content off center.
const { lineHeight: _lineHeight, ...inputTypography } = typography.metricMd;

const styles = StyleSheet.create({
  container: { gap: space[1] },
  input: {
    ...inputTypography,
    minHeight: touchTarget.min,
    minWidth: touchTarget.workout,
    paddingHorizontal: space[2],
    paddingVertical: space[2],
    borderRadius: radius.md,
    borderCurve: 'continuous',
    borderWidth: stroke.check,
    textAlign: 'center',
  },
});
