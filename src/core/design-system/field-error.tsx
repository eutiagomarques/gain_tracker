import CircleAlert from 'lucide-react-native/icons/circle-alert';
import { View } from 'react-native';

import { Text } from './text';
import { useTheme } from './theme';
import { iconSize, spacing, stroke } from './tokens';

/** Announced by screen readers as soon as it appears. */
export function FieldError({ message }: { message: string }) {
  const theme = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing['space-2'] }}>
      <CircleAlert size={iconSize.sm} strokeWidth={stroke.icon} color={theme.colors.danger} />
      <Text variant="label" color="danger" role="alert" style={{ flexShrink: 1 }}>
        {message}
      </Text>
    </View>
  );
}
