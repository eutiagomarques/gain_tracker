export type Session = { kind: 'local' };
export type Unsubscribe = () => void;

export interface AuthGateway {
  /** Calls the listener with the current session right away, then on every change. */
  observeSession(listener: (session: Session) => void): Unsubscribe;
}
