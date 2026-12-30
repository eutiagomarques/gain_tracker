import { ConsoleTelemetry } from './platform/local/console-telemetry';
import { LocalAuthGateway } from './platform/local/local-auth-gateway';
import type { PlatformServices } from './platform/platform-context';

/** The only place that picks implementations for the ports. */
export const platform: PlatformServices = {
  telemetry: new ConsoleTelemetry(),
  auth: new LocalAuthGateway(),
};
