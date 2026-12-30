import { useState } from 'react';

import { Button, Footer } from '@/core/design-system';
import type { ExerciseRef } from '@/core/domain/exercise';
import { useTranslation } from '@/core/i18n';
import { ExerciseBrowser } from '@/features/exercises';

import { addExercises } from '../domain/routine';
import { useRoutineDraft } from './routine-draft';
import { useRoutineServices } from './routines-context';

interface AddExercisesScreenProps {
  onCreateExercise: () => void;
  onDone: () => void;
}

/** Exercises enter the routine in the order they were chosen. */
export function AddExercisesScreen({ onCreateExercise, onDone }: AddExercisesScreenProps) {
  const { t } = useTranslation();
  const { newId } = useRoutineServices();
  const { edit } = useRoutineDraft();
  const [selected, setSelected] = useState<ExerciseRef[]>([]);

  const toggle = ({ id, name, muscleGroup, equipment }: ExerciseRef) =>
    setSelected((current) =>
      current.some((exercise) => exercise.id === id)
        ? current.filter((exercise) => exercise.id !== id)
        : [...current, { id, name, muscleGroup, equipment }],
    );

  const handleAdd = () => {
    edit((routine) => addExercises(routine, selected, newId));
    onDone();
  };

  return (
    <ExerciseBrowser
      selectedIds={selected.map((exercise) => exercise.id)}
      onPressExercise={toggle}
      footer={
        <Footer>
          <Button
            label={
              selected.length === 0
                ? t('routines.addExercises')
                : t('routines.addSelected', { count: selected.length })
            }
            disabled={selected.length === 0}
            onPress={handleAdd}
          />
          <Button variant="ghost" label={t('exercises.create')} onPress={onCreateExercise} />
        </Footer>
      }
    />
  );
}
