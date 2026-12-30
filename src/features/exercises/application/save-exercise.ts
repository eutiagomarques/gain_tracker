import type { ExerciseRef } from '@/core/domain/exercise';
import { ok, type Result } from '@/core/domain/result';

import { validateExercise, type ExerciseErrors, type ExerciseInput } from '../domain/exercise';
import type { ExerciseRepository } from '../domain/exercise-repository';

export interface ExerciseServices {
  exercises: ExerciseRepository;
  newId: () => string;
}

/** Creates a custom exercise, or updates the one with the given id. */
export function saveExercise(
  { exercises, newId }: ExerciseServices,
  input: ExerciseInput,
  id?: string,
): Result<ExerciseRef, ExerciseErrors> {
  const others = exercises.list().filter((exercise) => exercise.id !== id);
  const result = validateExercise(input, others);
  if (!result.ok) return result;

  const exercise = { id: id ?? newId(), ...result.value };
  exercises.saveCustom(exercise);
  return ok(exercise);
}
