import { and, asc, count, eq, isNull, max } from 'drizzle-orm';

import { exercise, routine, routineExercise, routineSet, type AppDatabase } from '@/core/db';
import type { Observe } from '@/core/domain/observable';

import type { Routine, RoutineExercise, RoutineSummary } from '../domain/routine';
import type { RoutineRepository } from '../domain/routine-repository';

export class DrizzleRoutineRepository implements RoutineRepository {
  readonly #database: AppDatabase;
  readonly #now: () => number;
  readonly observeSummaries: Observe<RoutineSummary[]>;

  constructor(database: AppDatabase, now: () => number) {
    this.#database = database;
    this.#now = now;
    // The summary shows exercise names, so renaming an exercise changes it too.
    this.observeSummaries = database.changes.observe(['routine', 'exercise'], () =>
      this.listSummaries(),
    );
  }

  listSummaries(): RoutineSummary[] {
    const { db } = this.#database;
    const summaries = new Map<string, RoutineSummary>();
    const routines = db
      .select({ id: routine.id, name: routine.name })
      .from(routine)
      .where(isNull(routine.deletedAt))
      .orderBy(asc(routine.position))
      .all();
    for (const row of routines) summaries.set(row.id, { ...row, exerciseNames: [], setCount: 0 });

    const items = db
      .select({
        routineId: routineExercise.routineId,
        exerciseName: exercise.name,
        setCount: count(routineSet.id),
      })
      .from(routineExercise)
      .innerJoin(exercise, eq(exercise.id, routineExercise.exerciseId))
      .leftJoin(routineSet, eq(routineSet.routineExerciseId, routineExercise.id))
      .groupBy(routineExercise.id)
      .orderBy(asc(routineExercise.position))
      .all();
    for (const item of items) {
      const summary = summaries.get(item.routineId);
      if (!summary) continue;
      summary.exerciseNames.push(item.exerciseName);
      summary.setCount += item.setCount;
    }
    return [...summaries.values()];
  }

  find(id: string): Routine | null {
    const { db } = this.#database;
    const found = db
      .select({ id: routine.id, name: routine.name })
      .from(routine)
      .where(and(eq(routine.id, id), isNull(routine.deletedAt)))
      .get();
    if (!found) return null;

    const exercises = new Map<string, RoutineExercise>();
    const rows = db
      .select({
        id: routineExercise.id,
        exercise: {
          id: exercise.id,
          name: exercise.name,
          muscleGroup: exercise.muscleGroup,
          equipment: exercise.equipment,
        },
      })
      .from(routineExercise)
      .innerJoin(exercise, eq(exercise.id, routineExercise.exerciseId))
      .where(eq(routineExercise.routineId, id))
      .orderBy(asc(routineExercise.position))
      .all();
    for (const row of rows) exercises.set(row.id, { ...row, sets: [] });

    const sets = db
      .select({
        id: routineSet.id,
        routineExerciseId: routineSet.routineExerciseId,
        loadGrams: routineSet.loadGrams,
        reps: routineSet.reps,
      })
      .from(routineSet)
      .innerJoin(routineExercise, eq(routineExercise.id, routineSet.routineExerciseId))
      .where(eq(routineExercise.routineId, id))
      .orderBy(asc(routineSet.position))
      .all();
    for (const { routineExerciseId, ...set } of sets) {
      exercises.get(routineExerciseId)?.sets.push(set);
    }
    return { ...found, exercises: [...exercises.values()] };
  }

  save({ id, name, exercises }: Routine): void {
    const now = this.#now();
    this.#database.db.transaction((tx) => {
      const last = tx
        .select({ position: max(routine.position) })
        .from(routine)
        .get();
      tx.insert(routine)
        .values({
          id,
          name,
          position: (last?.position ?? -1) + 1,
          createdAt: now,
          updatedAt: now,
        })
        .onConflictDoUpdate({ target: routine.id, set: { name, updatedAt: now } })
        .run();

      // The routine is one aggregate: rewriting its parts is simpler than comparing them, and the
      // ids stay the same. Sets go with their exercise, by cascade.
      tx.delete(routineExercise).where(eq(routineExercise.routineId, id)).run();
      exercises.forEach((item, position) => {
        tx.insert(routineExercise)
          .values({ id: item.id, routineId: id, exerciseId: item.exercise.id, position })
          .run();
        item.sets.forEach((set, setPosition) => {
          tx.insert(routineSet)
            .values({ ...set, routineExerciseId: item.id, position: setPosition })
            .run();
        });
      });
    });
    this.#database.changes.notify('routine');
  }

  delete(id: string): void {
    const now = this.#now();
    this.#database.db
      .update(routine)
      .set({ deletedAt: now, updatedAt: now })
      .where(eq(routine.id, id))
      .run();
    this.#database.changes.notify('routine');
  }

  reorder(ids: readonly string[]): void {
    const now = this.#now();
    this.#database.db.transaction((tx) => {
      const current = new Map(
        tx
          .select({ id: routine.id, position: routine.position })
          .from(routine)
          .all()
          .map((row) => [row.id, row.position]),
      );
      ids.forEach((id, position) => {
        if (current.get(id) === position) return;
        tx.update(routine).set({ position, updatedAt: now }).where(eq(routine.id, id)).run();
      });
    });
    this.#database.changes.notify('routine');
  }
}
