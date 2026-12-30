import { Button, Footer } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';

import { ExerciseBrowser } from './exercise-browser';

interface ExercisesScreenProps {
  onCreate: () => void;
  onEdit: (id: string) => void;
}

export function ExercisesScreen({ onCreate, onEdit }: ExercisesScreenProps) {
  const { t } = useTranslation();
  return (
    <ExerciseBrowser
      onPressExercise={(exercise) => onEdit(exercise.id)}
      footer={
        <Footer>
          <Button label={t('exercises.create')} onPress={onCreate} />
        </Footer>
      }
    />
  );
}
