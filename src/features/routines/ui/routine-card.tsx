import Copy from 'lucide-react-native/icons/copy';
import { Pressable, View } from 'react-native';

import { Card, IconButton, opacity, spacing, Text } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';

import type { RoutineSummary } from '../domain/routine';
import { MoveButtons, type MoveButtonsProps } from './move-buttons';

interface RoutineCardProps {
  routine: RoutineSummary;
  onEdit: () => void;
  onDuplicate: () => void;
  /** Set while the list is being reordered. */
  order: Omit<MoveButtonsProps, 'name'> | null;
}

export function RoutineCard({ routine, onEdit, onDuplicate, order }: RoutineCardProps) {
  const { t } = useTranslation();
  const { name, exerciseNames, setCount } = routine;
  const counts = [
    t('routines.exerciseCount', { count: exerciseNames.length }),
    t('routines.setCount', { count: setCount }),
  ].join(' · ');

  return (
    <Card style={{ flexDirection: 'row', alignItems: 'center', padding: 0, gap: 0 }}>
      <Pressable
        role="button"
        aria-label={`${name}, ${counts}`}
        accessibilityHint={t('routines.editHint')}
        onPress={onEdit}
        style={({ pressed }) => ({
          flex: 1,
          gap: spacing['space-1'],
          padding: spacing['space-4'],
          opacity: pressed ? opacity.pressed : 1,
        })}
      >
        <Text variant="heading">{name}</Text>
        <Text variant="caption" color="ink-muted" tabular>
          {counts}
        </Text>
        <Text variant="caption" color="ink-muted" numberOfLines={2}>
          {exerciseNames.join(', ')}
        </Text>
      </Pressable>
      <View style={{ flexDirection: 'row', paddingRight: spacing['space-2'] }}>
        {order ? (
          <MoveButtons name={name} {...order} />
        ) : (
          <IconButton
            icon={Copy}
            label={t('routines.duplicateLabel', { name })}
            onPress={onDuplicate}
          />
        )}
      </View>
    </Card>
  );
}
