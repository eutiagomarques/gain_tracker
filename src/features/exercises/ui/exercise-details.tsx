import { Text } from '@/core/design-system';
import type { ExerciseRef } from '@/core/domain/exercise';
import { useTranslation } from '@/core/i18n';

export function useExerciseDetails(): (exercise: ExerciseRef) => string {
  const { t } = useTranslation();
  return ({ muscleGroup, equipment }) =>
    t('exercises.details', {
      muscleGroup: t(`muscleGroups.${muscleGroup}`),
      equipment: t(`equipmentTypes.${equipment}`),
    });
}

/** "Peito · Barra" */
export function ExerciseDetails({ exercise }: { exercise: ExerciseRef }) {
  const details = useExerciseDetails();
  return (
    <Text variant="caption" color="ink-muted">
      {details(exercise)}
    </Text>
  );
}
