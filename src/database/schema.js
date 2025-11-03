import { getDBConnection } from './database';

export const createTables = async () => {
  const db = await getDBConnection();

  const userTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE,
      age INTEGER,
      synced INTEGER DEFAULT 0,
      last_updated DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await db.executeSql(userTableQuery);
  console.log('✅ Tables created');
};