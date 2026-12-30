import type { BaseSQLiteDatabase } from 'drizzle-orm/sqlite-core';

import type { ChangeNotifier } from './changes';
import type * as schema from './schema';

/** The app runs it on expo-sqlite and the tests on better-sqlite3, with the same migrations. */
export interface AppDatabase {
  db: BaseSQLiteDatabase<'sync', unknown, typeof schema>;
  changes: ChangeNotifier;
}
