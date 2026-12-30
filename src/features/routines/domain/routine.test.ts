import * as fc from 'fast-check';

import { sequentialIds } from '../../../../tests/support/test-database';
import {
  addExercises,
  addSet,
  copyRoutine,
  emptyRoutine,
  moveItem,
  nextCopyName,
  removeExercise,
  removeSet,
  ROUTINE_NAME_MAX_LENGTH,
  updateSet,
  validateRoutine,
} from './routine';

const bench = {
  id: 'bench',
  name: 'Supino reto',
  muscleGroup: 'chest',
  equipment: 'barbell',
} as const;

/** id-1 routine, id-2 exercise, id-3 set. */
function setup() {
  const newId = sequentialIds();
  return { newId, routine: addExercises(emptyRoutine(newId), [bench], newId) };
}

describe('sets', () => {
  it('an added exercise starts with one empty set', () => {
    expect(setup().routine.exercises).toEqual([
      { id: 'id-2', exercise: bench, sets: [{ id: 'id-3', loadGrams: null, reps: null }] },
    ]);
  });

  it('a new set repeats the last one', () => {
    const { routine, newId } = setup();
    const filled = updateSet(routine, 'id-2', 'id-3', { loadGrams: 97_500, reps: 5 });
    expect(addSet(filled, 'id-2', newId).exercises[0]?.sets).toEqual([
      { id: 'id-3', loadGrams: 97_500, reps: 5 },
      { id: 'id-4', loadGrams: 97_500, reps: 5 },
    ]);
  });

  it('the last set cannot be removed', () => {
    const { routine, newId } = setup();
    const two = addSet(routine, 'id-2', newId);
    const one = removeSet(two, 'id-2', 'id-3');
    expect(one.exercises[0]?.sets.map(({ id }) => id)).toEqual(['id-4']);
    expect(removeSet(one, 'id-2', 'id-4')).toEqual(one);
  });

  it('the same exercise can appear twice, and each one changes alone', () => {
    const { routine, newId } = setup();
    const twice = addExercises(routine, [bench], newId);
    const changed = updateSet(twice, 'id-4', 'id-5', { reps: 12 });
    expect(changed.exercises.map(({ sets }) => sets[0]?.reps)).toEqual([null, 12]);
    expect(removeExercise(changed, 'id-2').exercises.map(({ id }) => id)).toEqual(['id-4']);
  });
});

describe('moveItem', () => {
  const items = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  const order = (id: string, direction: 'up' | 'down') =>
    moveItem(items, id, direction)
      .map((item) => item.id)
      .join('');

  it('swaps with the neighbor and stops at the edges', () => {
    expect(order('b', 'up')).toBe('bac');
    expect(order('b', 'down')).toBe('acb');
    expect(order('a', 'up')).toBe('abc');
    expect(order('c', 'down')).toBe('abc');
    expect(order('missing', 'up')).toBe('abc');
    expect(order('missing', 'down')).toBe('abc');
  });
});

describe('validateRoutine', () => {
  it('needs a name and an exercise', () => {
    expect(validateRoutine(emptyRoutine(() => 'id'))).toEqual({
      ok: false,
      error: { name: 'required', exercises: 'required' },
    });
  });

  it('trims the name', () => {
    const { routine } = setup();
    expect(validateRoutine({ ...routine, name: ' Peito ' })).toEqual({
      ok: true,
      value: { ...routine, name: 'Peito' },
    });
  });
});

it('copyRoutine keeps the plan and shares no id', () => {
  const { routine, newId } = setup();
  expect(copyRoutine(routine, 'Cópia', newId)).toEqual({
    id: 'id-4',
    name: 'Cópia',
    exercises: [
      { id: 'id-5', exercise: bench, sets: [{ id: 'id-6', loadGrams: null, reps: null }] },
    ],
  });
});

describe('nextCopyName', () => {
  it.each([
    ['Peito', ['Peito'], 'Peito (cópia)'],
    ['Peito', ['Peito', 'Peito (cópia)'], 'Peito (cópia 2)'],
    ['Peito (cópia)', ['Peito', 'Peito (cópia)'], 'Peito (cópia 2)'],
    ['Peito (cópia 2)', ['Peito (cópia 2)'], 'Peito (cópia)'],
    ['Peito (cópia de segurança)', [], 'Peito (cópia de segurança) (cópia)'],
  ])('copies "%s" given %j as "%s"', (name, taken, expected) => {
    expect(nextCopyName(name, 'cópia', taken)).toBe(expected);
  });

  it('always fits the limit and is always new', () => {
    void fc.assert(
      fc.property(fc.string({ minLength: 1, maxLength: ROUTINE_NAME_MAX_LENGTH }), (name) => {
        const first = nextCopyName(name, 'cópia', [name]);
        const second = nextCopyName(first, 'cópia', [name, first]);
        expect(second).not.toBe(first);
        expect(Math.max(first.length, second.length)).toBeLessThanOrEqual(ROUTINE_NAME_MAX_LENGTH);
      }),
    );
  });
});
