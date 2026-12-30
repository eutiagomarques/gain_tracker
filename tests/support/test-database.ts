import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';

import { ChangeNotifier } from '@/core/db/changes';
import type { AppDatabase } from '@/core/db/database';
import * as schema from '@/core/db/schema';

/** Same migrations and settings as `core/db/client.ts`. Pass a path to reopen the same file. */
export function createTestDatabase(path = ':memory:') {
  const client = new Database(path);
  const db = drizzle(client, { schema });
  client.pragma('foreign_keys = OFF');
  migrate(db, { migrationsFolder: 'src/core/db/migrations' });
  client.pragma('foreign_keys = ON');

  const database: AppDatabase = { db, changes: new ChangeNotifier() };
  return { database, client };
}

/** Predictable ids: "id-1", "id-2"… */
export function sequentialIds(): () => string {
  let last = 0;
  return () => `id-${(last += 1)}`;
}
