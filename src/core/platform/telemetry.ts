/** Closed set of events: no free text, so nothing personal leaks into analytics. */
export type AppEvent = { name: 'app_opened' };
export type TraceName = 'app_start';
export type ErrorContext = { source: 'error_boundary' | 'database_write' };

export interface Trace {
  stop(): void;
}

export interface Telemetry {
  track(event: AppEvent): void;
  recordError(error: unknown, context?: ErrorContext): void;
  startTrace(name: TraceName): Trace;
}
