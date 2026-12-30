import { FlashList } from '@shopify/flash-list';
import { useState, type ReactNode } from 'react';
import { Keyboard, View } from 'react-native';

import { ChoiceChips, EmptyState, spacing, TextField, useTheme } from '@/core/design-system';
import { equipmentTypes, muscleGroups } from '@/core/domain/exercise';
import { useTranslation } from '@/core/i18n';

import { filterExercises, type Exercise, type ExerciseFilter } from '../domain/exercise';
import { ExerciseRow } from './exercise-row';
import { useExercises } from './exercises-context';

interface ExerciseBrowserProps {
  /** Turns the rows into checkboxes. */
  selectedIds?: readonly string[];
  onPressExercise: (exercise: Exercise) => void;
  footer: ReactNode;
}

/** Search, filters and list. Used to browse the exercises and to pick them for a routine. */
export function ExerciseBrowser({ selectedIds, onPressExercise, footer }: ExerciseBrowserProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const exercises = useExercises();
  const [filter, setFilter] = useState<ExerciseFilter>({
    query: '',
    muscleGroup: null,
    equipment: null,
  });

  const handlePress = (exercise: Exercise) => {
    // The footer is behind the keyboard, and it is the next step after choosing.
    Keyboard.dismiss();
    onPressExercise(exercise);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ gap: spacing['space-2'], paddingVertical: spacing['space-3'] }}>
        <View style={{ paddingHorizontal: spacing['space-4'] }}>
          <TextField
            label={t('exercises.search')}
            labelHidden
            placeholder={t('exercises.search')}
            value={filter.query}
            onChangeText={(query) => setFilter({ ...filter, query })}
            autoCorrect={false}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
        </View>
        <ChoiceChips
          scrollable
          label={t('exercises.muscleGroup')}
          value={filter.muscleGroup}
          onChange={(muscleGroup) => setFilter({ ...filter, muscleGroup })}
          options={[
            { value: null, label: t('exercises.allMuscles') },
            ...muscleGroups.map((value) => ({ value, label: t(`muscleGroups.${value}`) })),
          ]}
        />
        <ChoiceChips
          scrollable
          label={t('exercises.equipment')}
          value={filter.equipment}
          onChange={(equipment) => setFilter({ ...filter, equipment })}
          options={[
            { value: null, label: t('exercises.allEquipment') },
            ...equipmentTypes.map((value) => ({ value, label: t(`equipmentTypes.${value}`) })),
          ]}
        />
      </View>
      {exercises && (
        <FlashList
          data={filterExercises(exercises, filter)}
          extraData={selectedIds}
          keyExtractor={(exercise) => exercise.id}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          renderItem={({ item }) => (
            <ExerciseRow
              exercise={item}
              selected={selectedIds?.includes(item.id)}
              onPress={selectedIds || item.isCustom ? () => handlePress(item) : undefined}
            />
          )}
          ListEmptyComponent={
            <View style={{ padding: spacing['space-4'] }}>
              <EmptyState title={t('exercises.emptyTitle')} body={t('exercises.emptyBody')} />
            </View>
          }
        />
      )}
      {footer}
    </View>
  );
}
