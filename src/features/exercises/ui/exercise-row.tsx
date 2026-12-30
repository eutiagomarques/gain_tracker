import Check from 'lucide-react-native/icons/check';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import type { ReactNode } from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';

import { iconSize, opacity, spacing, stroke, Text, useTheme } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';

import type { Exercise } from '../domain/exercise';
import { useExerciseDetails } from './exercise-details';

interface ExerciseRowProps {
  exercise: Exercise;
  /** Undefined when the list is not for choosing. */
  selected?: boolean | undefined;
  /** Without it, the row is plain text. */
  onPress?: (() => void) | undefined;
}

export function ExerciseRow({ exercise, selected, onPress }: ExerciseRowProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const details = useExerciseDetails();
  const description = exercise.isCustom
    ? `${details(exercise)} · ${t('exercises.custom')}`
    : details(exercise);

  const style: ViewStyle = {
    minHeight: spacing['touch-workout'],
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing['space-3'],
    paddingHorizontal: spacing['space-4'],
    paddingVertical: spacing['space-2'],
    backgroundColor: selected ? colors['brand-soft'] : colors.surface,
    borderBottomWidth: stroke.control,
    borderBottomColor: colors.line,
  };

  let trailing: ReactNode = null;
  if (selected) {
    trailing = <Check size={iconSize.md} strokeWidth={stroke.icon} color={colors.brand} />;
  } else if (selected === undefined && onPress) {
    trailing = (
      <ChevronRight size={iconSize.sm} strokeWidth={stroke.icon} color={colors['ink-muted']} />
    );
  }

  const content = (
    <>
      <View style={{ flex: 1 }}>
        <Text>{exercise.name}</Text>
        <Text variant="caption" color="ink-muted">
          {description}
        </Text>
      </View>
      {trailing}
    </>
  );

  if (!onPress) {
    return (
      <View accessible style={style}>
        {content}
      </View>
    );
  }
  return (
    <Pressable
      {...(selected === undefined
        ? { role: 'button', accessibilityHint: t('exercises.editHint') }
        : { role: 'checkbox', 'aria-checked': selected })}
      aria-label={`${exercise.name}, ${description}`}
      onPress={onPress}
      style={({ pressed }) => [style, pressed && { opacity: opacity.pressed }]}
    >
      {content}
    </Pressable>
  );
}
