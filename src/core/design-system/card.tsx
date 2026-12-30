import { View, type ViewProps } from 'react-native';

import { useTheme } from './theme';
import { radius, spacing } from './tokens';

export function Card({ style, ...props }: ViewProps) {
  const theme = useTheme();
  return (
    <View
      {...props}
      style={[
        {
          backgroundColor: theme.colors.surface,
          borderRadius: radius['radius-lg'],
          borderCurve: 'continuous',
          padding: spacing['space-4'],
          gap: spacing['space-3'],
        },
        style,
      ]}
    />
  );
}
