import { create } from 'zustand';

import type { Routine } from '../domain/routine';

interface RoutineDraft {
  /** What is being edited. Nothing is stored until the person saves. */
  draft: Routine | null;
  changed: boolean;
  start: (routine: Routine) => void;
  edit: (change: (draft: Routine) => Routine) => void;
  /** Nothing left to lose: it was saved, deleted or given up. The screen may still be closing. */
  settle: () => void;
  clear: () => void;
}

/** Shared by the editor and the exercise picker, which are separate screens. */
export const useRoutineDraft = create<RoutineDraft>()((set) => ({
  draft: null,
  changed: false,
  start: (draft) => set({ draft, changed: false }),
  edit: (change) => set(({ draft }) => (draft ? { draft: change(draft), changed: true } : {})),
  settle: () => set({ changed: false }),
  clear: () => set({ draft: null, changed: false }),
}));
