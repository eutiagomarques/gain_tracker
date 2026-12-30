import type { ExerciseRef } from '@/core/domain/exercise';
import type { Observe } from '@/core/domain/observable';

import type { Exercise } from './exercise';

export interface ExerciseRepository {
  /** Available exercises, by name. Deleted ones are left out. */
  observeAll: Observe<Exercise[]>;
  list(): Exercise[];
  saveCustom(exercise: ExerciseRef): void;
  /** Routines that already use the exercise keep it. */
  deleteCustom(id: string): void;
}
