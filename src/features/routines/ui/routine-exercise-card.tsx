import Trash2 from 'lucide-react-native/icons/trash-2';
import X from 'lucide-react-native/icons/x';
import { View } from 'react-native';

import { Button, Card, IconButton, NumberField, spacing, Text } from '@/core/design-system';
import { gramsToKilograms, kilogramsToGrams } from '@/core/domain/load';
import { useTranslation } from '@/core/i18n';
import { ExerciseDetails } from '@/features/exercises';

import {
  addSet,
  removeSet,
  updateSet,
  type Routine,
  type RoutineExercise,
  type RoutineSet,
} from '../domain/routine';
import { MoveButtons, type MoveButtonsProps } from './move-buttons';
import { useRoutineServices } from './routines-context';

interface RoutineExerciseCardProps extends Omit<MoveButtonsProps, 'name'> {
  item: RoutineExercise;
  onRemove: () => void;
  onChange: (change: (routine: Routine) => Routine) => void;
}

export function RoutineExerciseCard({
  item,
  onRemove,
  onChange,
  ...order
}: RoutineExerciseCardProps) {
  const { t } = useTranslation();
  const { newId } = useRoutineServices();
  const { name } = item.exercise;

  return (
    <Card>
      <View>
        <Text variant="heading">{name}</Text>
        <ExerciseDetails exercise={item.exercise} />
      </View>
      <View>
        <View style={[row, { minHeight: 0 }]}>
          <ColumnTitle style={columns.number} title={t('routines.set')} />
          <ColumnTitle style={columns.load} title={t('routines.load')} />
          <ColumnTitle style={columns.reps} title={t('routines.reps')} />
          <View style={columns.remove} />
        </View>
        {item.sets.map((set, index) => (
          <SetRow
            key={set.id}
            set={set}
            number={index + 1}
            exerciseName={name}
            canRemove={item.sets.length > 1}
            onRemove={() => onChange((routine) => removeSet(routine, item.id, set.id))}
            onChange={(change) =>
              onChange((routine) => updateSet(routine, item.id, set.id, change))
            }
          />
        ))}
      </View>
      <Button
        variant="secondary"
        label={t('routines.addSet')}
        onPress={() => onChange((routine) => addSet(routine, item.id, newId))}
      />
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        <MoveButtons name={name} {...order} />
        <IconButton
          icon={Trash2}
          label={t('routines.removeExercise', { name })}
          onPress={onRemove}
        />
      </View>
    </Card>
  );
}

const row = {
  minHeight: spacing.touch,
  flexDirection: 'row',
  alignItems: 'center',
  gap: spacing['space-2'],
} as const;

const columns = {
  number: { width: spacing.touch },
  load: { flex: 3 },
  reps: { flex: 2 },
  remove: { width: spacing.touch },
} as const;

function ColumnTitle({
  title,
  style,
}: {
  title: string;
  style: { flex: number } | { width: number };
}) {
  // Hidden from screen readers: each field already says what it is.
  return (
    <Text variant="caption" color="ink-muted" aria-hidden style={[style, { textAlign: 'center' }]}>
      {title}
    </Text>
  );
}

interface SetRowProps {
  set: RoutineSet;
  number: number;
  exerciseName: string;
  canRemove: boolean;
  onRemove: () => void;
  onChange: (change: Partial<Omit<RoutineSet, 'id'>>) => void;
}

function SetRow({ set, number, exerciseName, canRemove, onRemove, onChange }: SetRowProps) {
  const { t } = useTranslation();
  const names = { number, name: exerciseName };
  return (
    <View style={row}>
      <Text variant="label" tabular aria-hidden style={[columns.number, { textAlign: 'center' }]}>
        {number}
      </Text>
      <NumberField
        label={t('routines.loadLabel', names)}
        value={set.loadGrams === null ? null : gramsToKilograms(set.loadGrams)}
        onChangeValue={(value) =>
          onChange({ loadGrams: value === null ? null : kilogramsToGrams(value) })
        }
        decimalPlaces={2}
        style={columns.load}
      />
      <NumberField
        label={t('routines.repsLabel', names)}
        value={set.reps}
        onChangeValue={(reps) => onChange({ reps })}
        style={columns.reps}
      />
      <IconButton
        icon={X}
        label={t('routines.removeSet', names)}
        disabled={!canRemove}
        onPress={onRemove}
      />
    </View>
  );
}
