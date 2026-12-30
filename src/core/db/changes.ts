import type { Observe, Unsubscribe } from '../domain/observable';

/** What a query depends on. A routine includes its exercises and sets. */
export type Topic = 'exercise' | 'routine';

/**
 * Tells observers that a write was committed. SQLite's own update hook fires once per row and
 * before the commit, so repositories announce their writes here instead.
 */
export class ChangeNotifier {
  readonly #listeners = new Map<() => void, readonly Topic[]>();

  subscribe(topics: readonly Topic[], listener: () => void): Unsubscribe {
    // A new function each time, so that the same listener can subscribe twice.
    const entry = () => listener();
    this.#listeners.set(entry, topics);
    return () => {
      this.#listeners.delete(entry);
    };
  }

  notify(topic: Topic): void {
    for (const [listener, topics] of [...this.#listeners]) {
      if (topics.includes(topic)) listener();
    }
  }

  observe<T>(topics: readonly Topic[], query: () => T): Observe<T> {
    return (listener) => {
      const emit = () => listener(query());
      emit();
      return this.subscribe(topics, emit);
    };
  }
}
