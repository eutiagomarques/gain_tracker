import type { AppEvent, ErrorContext, Telemetry, Trace, TraceName } from '../telemetry';

type Logger = Pick<Console, 'info' | 'error'>;

export class ConsoleTelemetry implements Telemetry {
  readonly #logger: Logger;
  readonly #now: () => number;

  constructor(logger: Logger = console, now: () => number = () => performance.now()) {
    this.#logger = logger;
    this.#now = now;
  }

  track(event: AppEvent): void {
    this.#logger.info('[telemetry] event', event);
  }

  recordError(error: unknown, context?: ErrorContext): void {
    this.#logger.error('[telemetry] error', error, context);
  }

  startTrace(name: TraceName): Trace {
    const startedAt = this.#now();
    let stopped = false;
    return {
      stop: () => {
        if (stopped) return;
        stopped = true;
        this.#logger.info('[telemetry] trace', { name, durationMs: this.#now() - startedAt });
      },
    };
  }
}
