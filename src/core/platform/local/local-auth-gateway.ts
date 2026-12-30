import type { Unsubscribe } from '../../domain/observable';
import type { AuthGateway, Session } from '../auth-gateway';

/** The app is complete without an account: there is always one local session, and it never changes. */
export class LocalAuthGateway implements AuthGateway {
  observeSession(listener: (session: Session) => void): Unsubscribe {
    listener({ kind: 'local' });
    return () => undefined;
  }
}
