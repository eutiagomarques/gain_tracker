import { createContext, use, useEffect, useState } from 'react';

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
