import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { exercise, routineExercise, routineSet, type AppDatabase } from '@/core/db';

import { createTestDatabase, sequentialIds } from '../../../../tests/support/test-database';
import { duplicateRoutine, moveRoutine, saveRoutine } from '../application/routine-use-cases';
import { addExercises, addSet, emptyRoutine, moveItem, updateSet } from '../domain/routine';
import { DrizzleRoutineRepository } from './drizzle-routine-repository';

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
  equipment: 'dumbbell',
} as const;

function addCatalog({ db }: AppDatabase) {
  const lifecycle = { isCustom: false, createdAt: 0, updatedAt: 0 };
  db.insert(exercise)
    .values([
      { ...bench, ...lifecycle },
      { ...curl, ...lifecycle },
    ])
    .run();
}

function setup() {
  const { database } = createTestDatabase();
  addCatalog(database);
  const routines = new DrizzleRoutineRepository(database, () => 1000);
  const services = { routines, newId: sequentialIds() };
  const create = (name: string) => {
    let draft = addExercises(emptyRoutine(services.newId), [bench, curl], services.newId);
    const first = draft.exercises[0];
    const set = first?.sets[0];
    if (first && set) {
      draft = updateSet(draft, first.id, set.id, { loadGrams: 97_500, reps: 5 });
      draft = addSet(draft, first.id, services.newId);
    }
    const result = saveRoutine(services, { ...draft, name });
    if (!result.ok) throw new Error('invalid test routine');
    return result.value;
  };
  const names = () => routines.listSummaries().map((summary) => summary.name);
  return { database, routines, services, create, names };
}

it('reads back exactly what was saved', () => {
  const { routines, create } = setup();
  const saved = create('Peito');
  expect(routines.find(saved.id)).toEqual(saved);
  expect(routines.listSummaries()).toEqual([
    { id: saved.id, name: 'Peito', exerciseNames: ['Supino reto', 'Rosca direta'], setCount: 3 },
  ]);
});

it('is still there after the app closes and opens again', () => {
  const folder = mkdtempSync(join(tmpdir(), 'gain-tracker-'));
  const file = join(folder, 'test.db');
  try {
    const first = createTestDatabase(file);
    addCatalog(first.database);
    const newId = sequentialIds();
    const draft = { ...addExercises(emptyRoutine(newId), [bench], newId), name: 'Peito' };
    saveRoutine({ routines: new DrizzleRoutineRepository(first.database, () => 1), newId }, draft);
    first.client.close();

    const second = createTestDatabase(file);
    expect(new DrizzleRoutineRepository(second.database, () => 2).find(draft.id)).toEqual(draft);
    second.client.close();
  } finally {
    rmSync(folder, { recursive: true });
  }
});

it('rewrites exercises and sets on edit, without leaving old ones behind', () => {
  const { database, routines, services, create } = setup();
  const saved = create('Peito');
  const last = saved.exercises[1];
  const edited = {
    ...saved,
    name: 'Bíceps',
    exercises: moveItem(saved.exercises, last?.id ?? '', 'up').slice(0, 1),
  };
  saveRoutine(services, edited);

  expect(routines.find(saved.id)).toEqual(edited);
  expect(database.db.select().from(routineExercise).all()).toHaveLength(1);
  expect(database.db.select().from(routineSet).all()).toHaveLength(1);
});

it('keeps the old version when a save fails halfway', () => {
  const { routines, create } = setup();
  const saved = create('Peito');
  const broken = {
    ...saved,
    name: 'Quebrada',
    exercises: [
      ...saved.exercises,
      { id: 'new', exercise: { ...bench, id: 'does-not-exist' }, sets: [] },
    ],
  };
  expect(() => routines.save(broken)).toThrow();
  expect(routines.find(saved.id)).toEqual(saved);
});

it('does not save an invalid routine', () => {
  const { routines, services } = setup();
  expect(saveRoutine(services, emptyRoutine(services.newId)).ok).toBe(false);
  expect(routines.listSummaries()).toEqual([]);
});

it('keeps the chosen order, also after editing and deleting', () => {
  const { routines, services, create, names } = setup();
  const [a, b, c] = [create('A'), create('B'), create('C')];
  moveRoutine(services, c.id, 'up');
  expect(names()).toEqual(['A', 'C', 'B']);

  saveRoutine(services, { ...a, name: 'A2' });
  expect(names()).toEqual(['A2', 'C', 'B']);

  routines.delete(c.id);
  moveRoutine(services, b.id, 'up');
  create('D');
  expect(names()).toEqual(['B', 'A2', 'D']);
  expect(routines.find(c.id)).toBeNull();
});

it('duplicates the plan, and the copy is independent', () => {
  const { routines, services, create, names } = setup();
  const original = create('Peito');
  duplicateRoutine(services, original.id, 'cópia');
  duplicateRoutine(services, original.id, 'cópia');
  expect(names()).toEqual(['Peito', 'Peito (cópia)', 'Peito (cópia 2)']);

  const copyId = routines.listSummaries()[1]?.id ?? '';
  const copy = routines.find(copyId);
  expect(
    copy?.exercises.map(({ sets }) => sets.map(({ loadGrams, reps }) => [loadGrams, reps])),
  ).toEqual(
    original.exercises.map(({ sets }) => sets.map(({ loadGrams, reps }) => [loadGrams, reps])),
  );
  routines.delete(copyId);
  expect(routines.find(original.id)).toEqual(original);
});

it('a deleted exercise stays in the routines that use it', () => {
  const { database, routines, create } = setup();
  const saved = create('Peito');
  database.db.update(exercise).set({ deletedAt: 1 }).run();
  expect(routines.find(saved.id)).toEqual(saved);
});

it('observers see routine changes and exercise renames', () => {
  const { database, routines, create } = setup();
  const listener = jest.fn();
  routines.observeSummaries(listener);
  create('Peito');
  expect(listener).toHaveBeenCalledTimes(2);
  database.changes.notify('exercise');
  expect(listener).toHaveBeenCalledTimes(3);
});
