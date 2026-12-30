import { getRandomBytes } from 'expo-crypto';

import {
  DrizzleExerciseRepository,
  syncCatalog,
  type ExerciseServices,
} from '@/features/exercises';
import { DrizzleRoutineRepository, type RoutineServices } from '@/features/routines';

import { openDatabase } from './db/client';
import { createUuidV7, UUID_RANDOM_BYTES } from './domain/uuid';
import { ConsoleTelemetry } from './platform/local/console-telemetry';
import { LocalAuthGateway } from './platform/local/local-auth-gateway';
import type { PlatformServices } from './platform/platform-context';

/** The only place that picks implementations for the ports. */
export const platform: PlatformServices = {
  telemetry: new ConsoleTelemetry(),
  auth: new LocalAuthGateway(),
};

export interface AppServices {
  exercises: ExerciseServices;
  routines: RoutineServices;
}

const now = () => Date.now();
const newId = () => createUuidV7(now(), getRandomBytes(UUID_RANDOM_BYTES));

let started: Promise<AppServices> | null = null;

/** Opens the database once. After a failure, calling it again tries again. */
export function startServices(): Promise<AppServices> {
  started ??= createServices().catch((error: unknown) => {
    started = null;
    throw error;
  });
  return started;
}

async function createServices(): Promise<AppServices> {
  const database = await openDatabase();
  syncCatalog(database, now);
  return {
    exercises: { exercises: new DrizzleExerciseRepository(database, now), newId },
    routines: { routines: new DrizzleRoutineRepository(database, now), newId },
  };
}
