import { eq } from 'drizzle-orm';

import { exercise, type AppDatabase } from '@/core/db';
import type { ExerciseRef } from '@/core/domain/exercise';

import { catalog } from './catalog';

/**
 * Brings the stored catalog to the version shipped with the app. It runs on every start and
 * writes only what differs. An exercise that left the catalog is marked as deleted, not removed,
 * because routines may still use it.
 */
export function syncCatalog(
  { db, changes }: AppDatabase,
  now: () => number,
  entries: readonly ExerciseRef[] = catalog,
): void {
  const stored = new Map(
    db
      .select()
      .from(exercise)
      .where(eq(exercise.isCustom, false))
      .all()
      .map((row) => [row.id, row]),
  );
  const updatedAt = now();

  const outdated = entries.filter((entry) => {
    const row = stored.get(entry.id);
    stored.delete(entry.id);
    return (
      row?.name !== entry.name ||
      row.muscleGroup !== entry.muscleGroup ||
      row.equipment !== entry.equipment ||
      row.deletedAt !== null
    );
  });
  const retired = [...stored.values()].filter((row) => row.deletedAt === null);
  if (outdated.length === 0 && retired.length === 0) return;

  db.transaction((tx) => {
    for (const { id, name, muscleGroup, equipment } of outdated) {
      const values = { name, muscleGroup, equipment, updatedAt, deletedAt: null };
      tx.insert(exercise)
        .values({ id, ...values, isCustom: false, createdAt: updatedAt })
        .onConflictDoUpdate({ target: exercise.id, set: values })
        .run();
    }
    for (const { id } of retired) {
      tx.update(exercise).set({ deletedAt: updatedAt, updatedAt }).where(eq(exercise.id, id)).run();
    }
  });
  changes.notify('exercise');
}
