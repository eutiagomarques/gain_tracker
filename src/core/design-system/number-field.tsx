import { useState } from 'react';
import { StyleSheet, TextInput, View, type StyleProp, type ViewStyle } from 'react-native';

import {
  formatDecimal,
  isDecimalDraft,
  parseDecimal,
  type DecimalPlaces,
} from '@/core/domain/decimal';

import { useTheme } from './theme';
import { fontFamily, opacity, radius, spacing, stroke, typography, type TouchSize } from './tokens';

export interface NumberFieldProps {
  /** Nome lido pelo leitor de tela, com unidade: "Carga da série 4, em quilos". */
  label: string;
  /** `null` mostra o campo vazio. */
  value: number | null;
  onChangeValue: (value: number | null) => void;
  decimalPlaces?: DecimalPlaces;
  size?: TouchSize;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function NumberField({
  label,
  value,
  onChangeValue,
  decimalPlaces = 0,
  size = 'touch-workout',
  disabled = false,
  style,
}: NumberFieldProps) {
  const theme = useTheme();
  // Enquanto o campo tem foco, vale o texto digitado: "97," ainda não é um número.
  const [draft, setDraft] = useState<string | null>(null);
  const focused = draft !== null;
  const formatted = value === null ? '' : formatDecimal(value, decimalPlaces);

  const handleChangeText = (text: string) => {
    if (!isDecimalDraft(text, decimalPlaces)) return;
    // Alguns teclados mandam ponto; na tela o decimal é sempre vírgula.
    setDraft(text.replace('.', ','));
    onChangeValue(parseDecimal(text));
  };

  return (
    <View
      style={[
        { minWidth: spacing['touch-workout'], opacity: disabled ? opacity.disabled : 1 },
        style,
      ]}
    >
      <View
        style={[
          StyleSheet.absoluteFill,
          {
            // O toque vale na altura toda; a caixa desenhada deixa respiro entre as linhas.
            marginVertical: size === 'touch-workout' ? spacing['space-2'] : 0,
            backgroundColor: theme.colors.sunken,
            borderRadius: radius['radius-md'],
            borderCurve: 'continuous',
            borderWidth: stroke.focus,
            borderColor: focused ? theme.colors.brand : 'transparent',
            pointerEvents: 'none',
          },
        ]}
      />
      <TextInput
        aria-label={label}
        aria-disabled={disabled}
        editable={!disabled}
        value={draft ?? formatted}
        onFocus={() => setDraft(formatted)}
        onBlur={() => setDraft(null)}
        onChangeText={handleChangeText}
        keyboardType={decimalPlaces === 0 ? 'number-pad' : 'decimal-pad'}
        placeholder="–"
        placeholderTextColor={theme.colors['ink-muted']}
        selectionColor={theme.colors.brand}
        selectTextOnFocus
        style={{
          minHeight: spacing[size],
          paddingHorizontal: spacing['space-2'],
          paddingVertical: 0,
          textAlign: 'center',
          textAlignVertical: 'center',
          color: theme.colors.ink,
          fontFamily,
          fontVariant: ['tabular-nums'],
          fontSize: typography['metric-md'].fontSize,
          fontWeight: typography['metric-md'].fontWeight,
        }}
      />
    </View>
  );
}
