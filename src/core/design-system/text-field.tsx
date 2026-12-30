import { useState } from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';

import { Text } from './text';
import { useTheme } from './theme';
import { fontFamily, radius, spacing, stroke, typography } from './tokens';

export interface TextFieldProps extends Pick<
  TextInputProps,
  | 'value'
  | 'onChangeText'
  | 'placeholder'
  | 'maxLength'
  | 'autoFocus'
  | 'autoCorrect'
  | 'autoCapitalize'
  | 'returnKeyType'
  | 'clearButtonMode'
> {
  label: string;
  /** For a search box, where the placeholder already says what it is. */
  labelHidden?: boolean;
  /** Only marks the field. Say what is wrong with `FieldError`. */
  invalid?: boolean;
}

export function TextField({
  label,
  labelHidden = false,
  invalid = false,
  ...props
}: TextFieldProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  const border = invalid ? 'danger' : focused ? 'brand' : null;

  return (
    <View style={{ gap: spacing['space-1'] }}>
      {!labelHidden && (
        <Text variant="caption" color="ink-muted" aria-hidden>
          {label}
        </Text>
      )}
      <TextInput
        {...props}
        aria-label={label}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholderTextColor={theme.colors['ink-muted']}
        selectionColor={theme.colors.brand}
        style={{
          minHeight: spacing.touch,
          paddingHorizontal: spacing['space-3'],
          paddingVertical: spacing['space-2'],
          borderRadius: radius['radius-md'],
          borderCurve: 'continuous',
          borderWidth: stroke.focus,
          borderColor: border ? theme.colors[border] : 'transparent',
          backgroundColor: theme.colors.sunken,
          color: theme.colors.ink,
          fontFamily,
          fontSize: typography.body.fontSize,
          fontWeight: typography.body.fontWeight,
        }}
      />
    </View>
  );
}
