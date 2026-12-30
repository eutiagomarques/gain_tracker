import { useState, type ReactNode } from 'react';
import { Platform, View } from 'react-native';
import { KeyboardAwareScrollView, KeyboardStickyView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from './text';
import { useTheme } from './theme';
import { spacing } from './tokens';

export interface ScreenProps {
  /** Title drawn in the content. Leave it out on screens with a native header. */
  title?: string;
  /**
   * Stays below the content, outside the scroll, and rises with the keyboard: the iOS number pad
   * has no key to close it, so the main action cannot stay behind it. Use `Footer`.
   */
  footer?: ReactNode;
  children: ReactNode;
}

export function Screen({ title, footer, children }: ScreenProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [footerHeight, setFooterHeight] = useState(0);
  // iOS insets the scroll view by itself. Android without a header needs the inset added.
  const topInset = Platform.OS === 'android' && title !== undefined ? insets.top : 0;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <KeyboardAwareScrollView
        contentInsetAdjustmentBehavior="automatic"
        bottomOffset={footerHeight + spacing['space-4']}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        style={{ flex: 1 }}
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
      {footer !== undefined && (
        <KeyboardStickyView
          // The footer already leaves room for the home indicator, which the keyboard covers.
          offset={{ opened: Math.max(insets.bottom - spacing['space-3'], 0) }}
          onLayout={(event) => setFooterHeight(event.nativeEvent.layout.height)}
        >
          {footer}
        </KeyboardStickyView>
      )}
    </View>
  );
}
