import { ok, type Result } from '@/core/domain/result';

import {
  copyRoutine,
  moveItem,
  nextCopyName,
  validateRoutine,
  type Direction,
  type NewId,
  type Routine,
  type RoutineErrors,
} from '../domain/routine';
import type { RoutineRepository } from '../domain/routine-repository';

export interface RoutineServices {
  routines: RoutineRepository;
  newId: NewId;
}

export function saveRoutine(
  { routines }: RoutineServices,
  draft: Routine,
): Result<Routine, RoutineErrors> {
  const result = validateRoutine(draft);
  if (!result.ok) return result;
  routines.save(result.value);
  return ok(result.value);
}

/** `copyLabel` is the word shown in the name of the copy: "Peito (cópia)". */
export function duplicateRoutine(
  { routines, newId }: RoutineServices,
  id: string,
  copyLabel: string,
): void {
  const original = routines.find(id);
  if (!original) return;
  const taken = routines.listSummaries().map((summary) => summary.name);
  routines.save(copyRoutine(original, nextCopyName(original.name, copyLabel, taken), newId));
}

export function moveRoutine({ routines }: RoutineServices, id: string, direction: Direction): void {
  const moved = moveItem(routines.listSummaries(), id, direction);
  routines.reorder(moved.map((summary) => summary.id));
}
