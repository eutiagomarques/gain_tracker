import { and, eq, isNull } from 'drizzle-orm';

import { exercise, type AppDatabase } from '@/core/db';
import type { ExerciseRef } from '@/core/domain/exercise';
import type { Observe } from '@/core/domain/observable';

import type { Exercise } from '../domain/exercise';
import type { ExerciseRepository } from '../domain/exercise-repository';

const byName = (a: ExerciseRef, b: ExerciseRef) => a.name.localeCompare(b.name, 'pt-BR');

export class DrizzleExerciseRepository implements ExerciseRepository {
  readonly #database: AppDatabase;
  readonly #now: () => number;
  readonly observeAll: Observe<Exercise[]>;

  constructor(database: AppDatabase, now: () => number) {
    this.#database = database;
    this.#now = now;
    this.observeAll = database.changes.observe(['exercise'], () => this.list());
  }

  list(): Exercise[] {
    return this.#database.db
      .select({
        id: exercise.id,
        name: exercise.name,
        muscleGroup: exercise.muscleGroup,
        equipment: exercise.equipment,
        isCustom: exercise.isCustom,
      })
      .from(exercise)
      .where(isNull(exercise.deletedAt))
      .all()
      .sort(byName);
  }

  saveCustom({ id, name, muscleGroup, equipment }: ExerciseRef): void {
    const now = this.#now();
    const values = { name, muscleGroup, equipment, updatedAt: now };
    this.#database.db
      .insert(exercise)
      .values({ id, ...values, isCustom: true, createdAt: now })
      .onConflictDoUpdate({
        target: exercise.id,
        set: values,
        // A catalog exercise is never overwritten.
        setWhere: eq(exercise.isCustom, true),
      })
      .run();
    this.#database.changes.notify('exercise');
  }

  deleteCustom(id: string): void {
    const now = this.#now();
    this.#database.db
      .update(exercise)
      .set({ deletedAt: now, updatedAt: now })
      .where(and(eq(exercise.id, id), eq(exercise.isCustom, true)))
      .run();
    this.#database.changes.notify('exercise');
  }
}
