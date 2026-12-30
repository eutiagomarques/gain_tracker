import type { LucideIcon } from 'lucide-react-native';
import { Pressable } from 'react-native';

import { useTheme } from './theme';
import { iconSize, opacity, spacing, stroke, type TouchSize } from './tokens';

export interface IconButtonProps {
  icon: LucideIcon;
  /** The only text of the button. Say what it acts on: "Remover Supino reto". */
  label: string;
  onPress: () => void;
  size?: TouchSize;
  disabled?: boolean;
}

export function IconButton({
  icon: Icon,
  label,
  onPress,
  size = 'touch',
  disabled = false,
}: IconButtonProps) {
  const theme = useTheme();
  return (
    <Pressable
      role="button"
      aria-label={label}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        width: spacing[size],
        height: spacing[size],
        alignItems: 'center',
        justifyContent: 'center',
        opacity: disabled ? opacity.disabled : pressed ? opacity.pressed : 1,
      })}
    >
      <Icon size={iconSize.sm} strokeWidth={stroke.icon} color={theme.colors.ink} />
    </Pressable>
  );
}
