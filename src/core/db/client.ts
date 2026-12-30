import { drizzle } from 'drizzle-orm/expo-sqlite';
import { migrate } from 'drizzle-orm/expo-sqlite/migrator';
import { openDatabaseSync } from 'expo-sqlite';

import { ChangeNotifier } from './changes';
import type { AppDatabase } from './database';
import migrations from './migrations/migrations';
import * as schema from './schema';

export async function openDatabase(): Promise<AppDatabase> {
  const client = openDatabaseSync('gain-tracker.db');
  client.execSync('PRAGMA journal_mode = WAL');

  const db = drizzle(client, { schema });
  await migrate(db, migrations);
  // After the migrations: rebuilding a table with foreign keys on would delete its children.
  client.execSync('PRAGMA foreign_keys = ON');

  return { db, changes: new ChangeNotifier() };
}
