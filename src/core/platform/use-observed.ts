import { useEffect, useState } from 'react';

import type { Observe } from '../domain/observable';

/** Null until the first value arrives. Pass a stable function, such as a repository property. */
export function useObserved<T>(observe: Observe<T>): T | null {
  const [value, setValue] = useState<T | null>(null);
  useEffect(() => observe((next) => setValue(() => next)), [observe]);
  return value;
}
