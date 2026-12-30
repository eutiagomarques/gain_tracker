import { createContext, use } from 'react';

import { useObserved } from '@/core/platform/use-observed';

import type { ExerciseServices } from '../application/save-exercise';

export const ExercisesContext = createContext<ExerciseServices | null>(null);

export function useExerciseServices(): ExerciseServices {
  const services = use(ExercisesContext);
  if (!services) throw new Error('ExercisesContext is missing above this component');
  return services;
}

export function useExercises() {
  return useObserved(useExerciseServices().exercises.observeAll);
}
