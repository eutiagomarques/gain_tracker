import { StyleSheet, View, type ViewProps } from 'react-native';

import { useTheme } from './theme';
import { radius, space } from './tokens';

/** Surface that groups related content. Separated from the background by tone, not by shadow. */
export function Card({ style, ...props }: ViewProps) {
  const { colors } = useTheme();
  return <View {...props} style={[styles.card, { backgroundColor: colors.surface }, style]} />;
}

const styles = StyleSheet.create({
  card: {
    gap: space[3],
    padding: space[4],
    borderRadius: radius.lg,
    borderCurve: 'continuous',
  },
});
