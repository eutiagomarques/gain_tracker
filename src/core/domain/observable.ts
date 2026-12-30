export type Unsubscribe = () => void;

/** Calls the listener with the current value right away, then on every change. */
export type Observe<T> = (listener: (value: T) => void) => Unsubscribe;
