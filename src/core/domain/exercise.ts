/** Stored in the database: add values freely, but never rename one without a migration. */
export const muscleGroups = [
  'chest',
  'back',
  'shoulders',
  'biceps',
  'triceps',
  'forearms',
  'quadriceps',
  'hamstrings',
  'glutes',
  'adductors',
  'calves',
  'core',
  'fullBody',
] as const;

export const equipmentTypes = [
  'barbell',
  'dumbbell',
  'machine',
  'cable',
  'smith',
  'bodyweight',
  'kettlebell',
  'band',
  'other',
] as const;

export type MuscleGroup = (typeof muscleGroups)[number];
export type Equipment = (typeof equipmentTypes)[number];

/** What other features need to know about an exercise. */
export interface ExerciseRef {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  equipment: Equipment;
}
