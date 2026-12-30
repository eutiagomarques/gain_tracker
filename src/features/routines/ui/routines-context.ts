import { createContext, use } from 'react';

import { useObserved } from '@/core/platform/use-observed';

import type { RoutineServices } from '../application/routine-use-cases';

export const RoutinesContext = createContext<RoutineServices | null>(null);

export function useRoutineServices(): RoutineServices {
  const services = use(RoutinesContext);
  if (!services) throw new Error('RoutinesContext is missing above this component');
  return services;
}

export function useRoutineSummaries() {
  return useObserved(useRoutineServices().routines.observeSummaries);
}
