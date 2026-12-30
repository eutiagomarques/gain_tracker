import { sql } from 'drizzle-orm';
import { check, index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

import { equipmentTypes, muscleGroups } from '../domain/exercise';

/** Epoch milliseconds. `deletedAt` marks a deletion, so that it can sync later. */
const lifecycle = {
  createdAt: integer('created_at').notNull(),
  updatedAt: integer('updated_at').notNull(),
  deletedAt: integer('deleted_at'),
};

export const exercise = sqliteTable('exercise', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  muscleGroup: text('muscle_group', { enum: muscleGroups }).notNull(),
  equipment: text('equipment', { enum: equipmentTypes }).notNull(),
  isCustom: integer('is_custom', { mode: 'boolean' }).notNull(),
  ...lifecycle,
});

export const routine = sqliteTable('routine', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  position: integer('position').notNull(),
  ...lifecycle,
});

/** Part of the routine: it is written, dated and deleted together with it. */
export const routineExercise = sqliteTable(
  'routine_exercise',
  {
    id: text('id').primaryKey(),
    routineId: text('routine_id')
      .notNull()
      .references(() => routine.id, { onDelete: 'cascade' }),
    exerciseId: text('exercise_id')
      .notNull()
      .references(() => exercise.id),
    position: integer('position').notNull(),
  },
  (table) => [
    index('routine_exercise_routine_idx').on(table.routineId, table.position),
    index('routine_exercise_exercise_idx').on(table.exerciseId),
  ],
);

/** Targets of a set. Null means the person did not set one. */
export const routineSet = sqliteTable(
  'routine_set',
  {
    id: text('id').primaryKey(),
    routineExerciseId: text('routine_exercise_id')
      .notNull()
      .references(() => routineExercise.id, { onDelete: 'cascade' }),
    position: integer('position').notNull(),
    loadGrams: integer('load_grams'),
    reps: integer('reps'),
  },
  (table) => [
    index('routine_set_exercise_idx').on(table.routineExerciseId, table.position),
    check('routine_set_load_check', sql`${table.loadGrams} >= 0`),
    check('routine_set_reps_check', sql`${table.reps} >= 0`),
  ],
);
