import type { Observe } from '@/core/domain/observable';

import type { Routine, RoutineSummary } from './routine';

export interface RoutineRepository {
  /** In the order chosen by the person. Deleted ones are left out. */
  observeSummaries: Observe<RoutineSummary[]>;
  listSummaries(): RoutineSummary[];
  find(id: string): Routine | null;
  /** Writes the whole routine at once. A new one goes to the end of the list. */
  save(routine: Routine): void;
  delete(id: string): void;
  /** Takes every routine id, in the new order. */
  reorder(ids: readonly string[]): void;
}
