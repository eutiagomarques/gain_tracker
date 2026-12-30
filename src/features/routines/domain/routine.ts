import type { ExerciseRef } from '@/core/domain/exercise';
import { fail, ok, type Result } from '@/core/domain/result';
import { normalizeText } from '@/core/domain/search-text';

/** Targets for a set. Null means the person did not set one. */
export interface RoutineSet {
  id: string;
  loadGrams: number | null;
  reps: number | null;
}

export interface RoutineExercise {
  id: string;
  exercise: ExerciseRef;
  sets: RoutineSet[];
}

export interface Routine {
  id: string;
  name: string;
  exercises: RoutineExercise[];
}

export interface RoutineSummary {
  id: string;
  name: string;
  exerciseNames: string[];
  setCount: number;
}

export interface RoutineErrors {
  name?: 'required';
  exercises?: 'required';
}

export type NewId = () => string;
export type Direction = 'up' | 'down';

export const ROUTINE_NAME_MAX_LENGTH = 60;

export function emptyRoutine(newId: NewId): Routine {
  return { id: newId(), name: '', exercises: [] };
}

/** Swaps an item with its neighbor. At the edge, the list stays as it is. */
export function moveItem<T extends { id: string }>(
  items: readonly T[],
  id: string,
  direction: Direction,
): T[] {
  const from = items.findIndex((item) => item.id === id);
  const moved = items[from];
  const neighbor = items[direction === 'up' ? from - 1 : from + 1];
  if (!moved || !neighbor) return [...items];
  return items.map((item) => (item === moved ? neighbor : item === neighbor ? moved : item));
}

/** Each exercise starts with one set to fill in. */
export function addExercises(
  routine: Routine,
  exercises: readonly ExerciseRef[],
  newId: NewId,
): Routine {
  const added = exercises.map((exercise) => ({
    id: newId(),
    exercise,
    sets: [{ id: newId(), loadGrams: null, reps: null }],
  }));
  return { ...routine, exercises: [...routine.exercises, ...added] };
}

export function removeExercise(routine: Routine, id: string): Routine {
  return { ...routine, exercises: routine.exercises.filter((item) => item.id !== id) };
}

function updateSets(
  routine: Routine,
  exerciseId: string,
  update: (sets: RoutineSet[]) => RoutineSet[],
): Routine {
  return {
    ...routine,
    exercises: routine.exercises.map((item) =>
      item.id === exerciseId ? { ...item, sets: update(item.sets) } : item,
    ),
  };
}

/** The new set repeats the last one, because that is the usual plan. */
export function addSet(routine: Routine, exerciseId: string, newId: NewId): Routine {
  return updateSets(routine, exerciseId, (sets) => {
    const last = sets.at(-1);
    return [...sets, { id: newId(), loadGrams: last?.loadGrams ?? null, reps: last?.reps ?? null }];
  });
}

/** An exercise always has a set. To have none, remove the exercise. */
export function removeSet(routine: Routine, exerciseId: string, setId: string): Routine {
  return updateSets(routine, exerciseId, (sets) =>
    sets.length > 1 ? sets.filter((set) => set.id !== setId) : sets,
  );
}

export function updateSet(
  routine: Routine,
  exerciseId: string,
  setId: string,
  change: Partial<Omit<RoutineSet, 'id'>>,
): Routine {
  return updateSets(routine, exerciseId, (sets) =>
    sets.map((set) => (set.id === setId ? { ...set, ...change } : set)),
  );
}

export function validateRoutine(routine: Routine): Result<Routine, RoutineErrors> {
  const name = routine.name.trim();
  const errors: RoutineErrors = {};
  if (name === '') errors.name = 'required';
  if (routine.exercises.length === 0) errors.exercises = 'required';
  return errors.name || errors.exercises ? fail(errors) : ok({ ...routine, name });
}

/** Same plan under new ids, so that editing the copy never touches the original. */
export function copyRoutine(routine: Routine, name: string, newId: NewId): Routine {
  return {
    id: newId(),
    name,
    exercises: routine.exercises.map(({ exercise, sets }) => ({
      id: newId(),
      exercise,
      sets: sets.map((set) => ({ ...set, id: newId() })),
    })),
  };
}

/** "Peito (cópia)", then "Peito (cópia 2)". A copy of a copy does not pile up suffixes. */
export function nextCopyName(name: string, label: string, taken: readonly string[]): string {
  const base = stripCopySuffix(name, label);
  const used = new Set(taken.map(normalizeText));
  for (let count = 1; ; count += 1) {
    const suffix = count === 1 ? ` (${label})` : ` (${label} ${count})`;
    const candidate = base.slice(0, ROUTINE_NAME_MAX_LENGTH - suffix.length).trimEnd() + suffix;
    if (!used.has(normalizeText(candidate))) return candidate;
  }
}

function stripCopySuffix(name: string, label: string): string {
  const start = name.lastIndexOf(` (${label}`);
  if (start <= 0) return name;
  const rest = name.slice(start + ` (${label}`.length);
  return /^( \d+)?\)$/.test(rest) ? name.slice(0, start) : name;
}
