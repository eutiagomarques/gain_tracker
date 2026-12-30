import { filterExercises, validateExercise, type ExerciseFilter } from './exercise';

const press = {
  id: '1',
  name: 'Supino reto com halteres',
  muscleGroup: 'chest',
  equipment: 'dumbbell',
} as const;
const extension = {
  id: '2',
  name: 'Tríceps testa',
  muscleGroup: 'triceps',
  equipment: 'barbell',
} as const;
const all = [press, extension];

describe('filterExercises', () => {
  const filter = (change: Partial<ExerciseFilter>) =>
    filterExercises(all, { query: '', muscleGroup: null, equipment: null, ...change });

  it('shows everything without a filter', () => {
    expect(filter({})).toEqual(all);
    expect(filter({ query: '   ' })).toEqual(all);
  });

  it.each(['triceps', 'TRÍCEPS', 'testa tri'])('finds "%s" without accents or order', (query) => {
    expect(filter({ query })).toEqual([extension]);
  });

  it('needs every word to match', () => {
    expect(filter({ query: 'halter supino' })).toEqual([press]);
    expect(filter({ query: 'supino barra' })).toEqual([]);
  });

  it('combines muscle group, equipment and text', () => {
    expect(filter({ muscleGroup: 'chest' })).toEqual([press]);
    expect(filter({ equipment: 'barbell' })).toEqual([extension]);
    expect(filter({ muscleGroup: 'chest', equipment: 'barbell' })).toEqual([]);
    expect(filter({ query: 'testa', muscleGroup: 'chest' })).toEqual([]);
  });
});

describe('validateExercise', () => {
  it('trims the name', () => {
    expect(
      validateExercise({ name: ' Landmine ', muscleGroup: 'back', equipment: 'barbell' }, all),
    ).toEqual({ ok: true, value: { name: 'Landmine', muscleGroup: 'back', equipment: 'barbell' } });
  });

  it('reports every missing field at once', () => {
    expect(validateExercise({ name: '  ', muscleGroup: null, equipment: null }, all)).toEqual({
      ok: false,
      error: { name: 'required', muscleGroup: 'required', equipment: 'required' },
    });
  });

  it('refuses a name that differs only in accents or case', () => {
    expect(
      validateExercise({ name: 'triceps TESTA', muscleGroup: 'back', equipment: 'band' }, all),
    ).toEqual({ ok: false, error: { name: 'taken' } });
  });
});
