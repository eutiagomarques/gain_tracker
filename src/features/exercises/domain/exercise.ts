import type { Equipment, ExerciseRef, MuscleGroup } from '@/core/domain/exercise';
import { fail, ok, type Result } from '@/core/domain/result';
import { normalizeText } from '@/core/domain/search-text';

export interface Exercise extends ExerciseRef {
  /** Created by the person. Catalog exercises cannot be edited or deleted. */
  isCustom: boolean;
}

export interface ExerciseFilter {
  query: string;
  muscleGroup: MuscleGroup | null;
  equipment: Equipment | null;
}

export interface ExerciseInput {
  name: string;
  muscleGroup: MuscleGroup | null;
  equipment: Equipment | null;
}

export interface ExerciseErrors {
  name?: 'required' | 'taken';
  muscleGroup?: 'required';
  equipment?: 'required';
}

export const EXERCISE_NAME_MAX_LENGTH = 60;

/** Every word of the query must be in the name, in any order: "halter supino" finds the press. */
export function filterExercises<T extends ExerciseRef>(
  exercises: readonly T[],
  { query, muscleGroup, equipment }: ExerciseFilter,
): T[] {
  const words = normalizeText(query).split(' ');
  return exercises.filter((exercise) => {
    if (muscleGroup !== null && exercise.muscleGroup !== muscleGroup) return false;
    if (equipment !== null && exercise.equipment !== equipment) return false;
    const name = normalizeText(exercise.name);
    return words.every((word) => name.includes(word));
  });
}

/** `others` are the exercises that already exist, without the one being edited. */
export function validateExercise(
  { name, muscleGroup, equipment }: ExerciseInput,
  others: readonly ExerciseRef[],
): Result<Omit<ExerciseRef, 'id'>, ExerciseErrors> {
  const trimmed = name.trim();
  const key = normalizeText(name);
  const errors: ExerciseErrors = {};

  if (key === '') errors.name = 'required';
  else if (others.some((other) => normalizeText(other.name) === key)) errors.name = 'taken';
  if (muscleGroup === null) errors.muscleGroup = 'required';
  if (equipment === null) errors.equipment = 'required';

  if (errors.name || muscleGroup === null || equipment === null) return fail(errors);
  return ok({ name: trimmed, muscleGroup, equipment });
}
