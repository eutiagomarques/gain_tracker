import type { ReactNode } from 'react';
import { Platform } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from './text';
import { useTheme } from './theme';
import { spacing } from './tokens';

export interface ScreenProps {
  /** Título desenhado no conteúdo. Omita em telas que já têm cabeçalho nativo. */
  title?: string;
  children: ReactNode;
}

export function Screen({ title, children }: ScreenProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  // No iOS a rolagem já desconta a área segura; no Android, sem cabeçalho, é preciso somá-la.
  const topInset = Platform.OS === 'android' && title !== undefined ? insets.top : 0;

  return (
    <KeyboardAwareScrollView
      contentInsetAdjustmentBehavior="automatic"
      bottomOffset={spacing['space-4']}
      keyboardShouldPersistTaps="handled"
      style={{ flex: 1, backgroundColor: theme.colors.bg }}
      contentContainerStyle={{
        paddingTop: topInset + spacing['space-4'],
        paddingHorizontal: spacing['space-4'],
        paddingBottom: spacing['space-8'],
        gap: spacing['space-6'],
      }}
    >
      {title !== undefined && <Text variant="title">{title}</Text>}
      {children}
    </KeyboardAwareScrollView>
  );
}
