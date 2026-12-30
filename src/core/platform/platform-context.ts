import { createContext, use, useEffect, useState } from 'react';

import { fail, ok, type Result } from '../domain/result';
import type { AuthGateway, Session } from './auth-gateway';
import type { Telemetry } from './telemetry';

export interface PlatformServices {
  telemetry: Telemetry;
  auth: AuthGateway;
}

/** Hands the ports to the UI, which never sees which implementation is behind them. */
export const PlatformContext = createContext<PlatformServices | null>(null);

function usePlatform(): PlatformServices {
  const services = use(PlatformContext);
  if (!services) throw new Error('PlatformContext is missing above this component');
  return services;
}

/** Null until the gateway reports the first session. */
export function useSession(): Session | null {
  const { auth } = usePlatform();
  const [session, setSession] = useState<Session | null>(null);
  useEffect(() => auth.observeSession(setSession), [auth]);
  return session;
}

/**
 * Runs a database write from an event handler, where no error boundary can see a failure.
 * The screen must check the result, say that it failed and keep what was typed.
 */
export function useWrite(): <T>(action: () => T) => Result<T, 'failed'> {
  const { telemetry } = usePlatform();
  return (action) => {
    try {
      return ok(action());
    } catch (error) {
      telemetry.recordError(error, { source: 'database_write' });
      return fail('failed');
    }
  };
}
