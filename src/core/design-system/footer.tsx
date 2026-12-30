import type { ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from './theme';
import { spacing, stroke } from './tokens';

/** Keeps the main action of a screen in reach while the content scrolls. */
export function Footer({ children }: { children: ReactNode }) {
  const { colors } = useTheme();
  const { bottom } = useSafeAreaInsets();
  return (
    <View
      style={{
        gap: spacing['space-3'],
        paddingTop: spacing['space-3'],
        paddingHorizontal: spacing['space-4'],
        paddingBottom: Math.max(bottom, spacing['space-3']),
        backgroundColor: colors.surface,
        borderTopWidth: stroke.control,
        borderTopColor: colors.line,
      }}
    >
      {children}
    </View>
  );
}
