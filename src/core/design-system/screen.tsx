import type { PropsWithChildren } from 'react';
import { Platform, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from './text';
import { useTheme } from './theme';
import { space } from './tokens';

interface ScreenProps extends PropsWithChildren {
  /** Omit when the navigation header already shows the title. */
  title?: string;
}

export function Screen({ title, children }: ScreenProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  // iOS insets the scroll view by itself. Android draws edge to edge and needs it here.
  const paddingTop = space[4] + (Platform.OS === 'android' && title ? insets.top : 0);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={[styles.content, { paddingTop }]}
    >
      {title ? <Text variant="title">{title}</Text> : null}
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: space[6], paddingHorizontal: space[4], paddingBottom: space[8] },
});
