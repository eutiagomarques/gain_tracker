import { eq } from 'drizzle-orm';

import { exercise } from '@/core/db';
import { normalizeText } from '@/core/domain/search-text';

import { createTestDatabase, sequentialIds } from '../../../../tests/support/test-database';
import { saveExercise } from '../application/save-exercise';
import { catalog } from './catalog';
import { DrizzleExerciseRepository } from './drizzle-exercise-repository';
import { syncCatalog } from './sync-catalog';

const bench = {
  id: 'bench',
  name: 'Supino reto',
  muscleGroup: 'chest',
  equipment: 'barbell',
} as const;
const curl = {
  id: 'curl',
  name: 'Rosca direta',
  muscleGroup: 'biceps',
  equipment: 'barbell',
} as const;

function setup() {
  const { database, client } = createTestDatabase();
  const now = jest.fn(() => 1000);
  const exercises = new DrizzleExerciseRepository(database, now);
  const row = (id: string) => database.db.select().from(exercise).where(eq(exercise.id, id)).get();
  return { database, client, now, exercises, row, newId: sequentialIds() };
}

describe('catalog', () => {
  it('has unique ids and names', () => {
    expect(new Set(catalog.map(({ id }) => id)).size).toBe(catalog.length);
    expect(new Set(catalog.map(({ name }) => normalizeText(name))).size).toBe(catalog.length);
  });

  it('is stored in full on the first start', () => {
    const { database, now, exercises } = setup();
    syncCatalog(database, now);
    expect(exercises.list()).toHaveLength(catalog.length);
    expect(exercises.list().every(({ isCustom }) => !isCustom)).toBe(true);
  });

  it('writes nothing when it is already up to date', () => {
    const { database, client, now } = setup();
    syncCatalog(database, now, [bench, curl]);
    const listener = jest.fn();
    database.changes.subscribe(['exercise'], listener);
    const before = client.prepare('select total_changes() as total').get();
    syncCatalog(database, now, [bench, curl]);
    expect(client.prepare('select total_changes() as total').get()).toEqual(before);
    expect(listener).not.toHaveBeenCalled();
  });

  it('updates, retires and brings back exercises, and leaves custom ones alone', () => {
    const { database, now, exercises, row, newId } = setup();
    syncCatalog(database, now, [bench, curl]);
    saveExercise(
      { exercises, newId },
      { name: 'Landmine', muscleGroup: 'back', equipment: 'barbell' },
    );

    now.mockReturnValue(2000);
    syncCatalog(database, now, [{ ...bench, name: 'Supino com barra' }]);
    expect(exercises.list().map(({ name }) => name)).toEqual(['Landmine', 'Supino com barra']);
    expect(row('bench')).toMatchObject({ createdAt: 1000, updatedAt: 2000 });
    expect(row('curl')).toMatchObject({ deletedAt: 2000 });

    syncCatalog(database, now, [bench, curl]);
    expect(row('curl')).toMatchObject({ deletedAt: null });
  });
});

describe('custom exercises', () => {
  const input = { name: 'Landmine', muscleGroup: 'back', equipment: 'barbell' } as const;

  it('are created, renamed and deleted', () => {
    const { exercises, now, row, newId } = setup();
    expect(saveExercise({ exercises, newId }, input)).toEqual({
      ok: true,
      value: { id: 'id-1', ...input },
    });

    now.mockReturnValue(2000);
    saveExercise({ exercises, newId }, { ...input, name: 'Remada landmine' }, 'id-1');
    expect(exercises.list()).toEqual([
      { ...input, id: 'id-1', name: 'Remada landmine', isCustom: true },
    ]);
    expect(row('id-1')).toMatchObject({ createdAt: 1000, updatedAt: 2000 });

    exercises.deleteCustom('id-1');
    expect(exercises.list()).toEqual([]);
    expect(row('id-1')).toMatchObject({ deletedAt: 2000 });
  });

  it('cannot take the name of another exercise, but keep their own', () => {
    const { database, exercises, now, newId } = setup();
    syncCatalog(database, now, [bench]);
    saveExercise({ exercises, newId }, input);
    expect(saveExercise({ exercises, newId }, { ...input, name: 'supino RETO' })).toEqual({
      ok: false,
      error: { name: 'taken' },
    });
    expect(saveExercise({ exercises, newId }, input, 'id-1').ok).toBe(true);
  });

  it('can reuse the name of a deleted exercise', () => {
    const { exercises, newId } = setup();
    saveExercise({ exercises, newId }, input);
    exercises.deleteCustom('id-1');
    expect(saveExercise({ exercises, newId }, input).ok).toBe(true);
  });

  it('never change the catalog', () => {
    const { database, exercises, now } = setup();
    syncCatalog(database, now, [bench]);
    exercises.saveCustom({ ...bench, name: 'Outro' });
    exercises.deleteCustom(bench.id);
    expect(exercises.list()).toEqual([{ ...bench, isCustom: false }]);
  });

  it('are sorted as Portuguese text', () => {
    const { database, exercises, now } = setup();
    const named = (id: string, name: string) => ({ ...bench, id, name });
    syncCatalog(database, now, [
      named('1', 'Flexão'),
      named('2', 'Élevação'),
      named('3', 'Agacho'),
    ]);
    expect(exercises.list().map(({ name }) => name)).toEqual(['Agacho', 'Élevação', 'Flexão']);
  });
});

it('observers get the current list, each change, and nothing after they leave', () => {
  const { exercises, newId } = setup();
  const listener = jest.fn();
  const unsubscribe = exercises.observeAll(listener);
  expect(listener).toHaveBeenLastCalledWith([]);

  const input = { name: 'Landmine', muscleGroup: 'back', equipment: 'barbell' } as const;
  saveExercise({ exercises, newId }, input);
  expect(listener).toHaveBeenLastCalledWith([{ id: 'id-1', ...input, isCustom: true }]);

  unsubscribe();
  exercises.deleteCustom('id-1');
  expect(listener).toHaveBeenCalledTimes(2);
});
