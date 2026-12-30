import { ConsoleTelemetry } from './console-telemetry';

describe('ConsoleTelemetry', () => {
  it('logs events and errors', () => {
    const logger = { info: jest.fn(), error: jest.fn() };
    const telemetry = new ConsoleTelemetry(logger);
    const error = new Error('boom');
    telemetry.track({ name: 'app_opened' });
    telemetry.recordError(error, { source: 'error_boundary' });
    expect(logger.info).toHaveBeenCalledWith('[telemetry] event', { name: 'app_opened' });
    expect(logger.error).toHaveBeenCalledWith('[telemetry] error', error, {
      source: 'error_boundary',
    });
  });

  it('measures a trace once, even if stopped twice', () => {
    const logger = { info: jest.fn(), error: jest.fn() };
    const now = jest.fn().mockReturnValueOnce(100).mockReturnValueOnce(350);
    const trace = new ConsoleTelemetry(logger, now).startTrace('app_start');
    trace.stop();
    trace.stop();
    expect(logger.info).toHaveBeenCalledTimes(1);
    expect(logger.info).toHaveBeenCalledWith('[telemetry] trace', {
      name: 'app_start',
      durationMs: 250,
    });
  });
});
