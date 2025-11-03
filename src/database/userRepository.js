import { getDBConnection } from './database';

export const insertUser = async (user) => {
  const db = await getDBConnection();
  const query = `
    INSERT INTO users (name, email, age, synced)
    VALUES (?, ?, ?, ?);
  `;
  await db.executeSql(query, [user.name, user.email, user.age, user.synced || 0]);
  console.log('✅ User inserted:', user.name);
};

export const getUsers = async () => {
  const db = await getDBConnection();
  const results = await db.executeSql('SELECT * FROM users;');

  const users = [];
  results.forEach(result => {
    for (let i = 0; i < result.rows.length; i++) {
      users.push(result.rows.item(i));
    }
  });

  return users;
};

export const updateUser = async (id, updates) => {
  const db = await getDBConnection();
  const query = `
    UPDATE users
    SET name = ?, email = ?, age = ?, synced = ?, last_updated = CURRENT_TIMESTAMP
    WHERE id = ?;
  `;
  await db.executeSql(query, [
    updates.name,
    updates.email,
    updates.age,
    updates.synced || 0,
    id,
  ]);
  console.log('✏️ User updated:', id);
};

export const deleteUser = async (id) => {
  const db = await getDBConnection();
  const query = 'DELETE FROM users WHERE id = ?;';
  await db.executeSql(query, [id]);
  console.log('🗑️ User deleted:', id);
};

export const getUnsyncedUsers = async () => {
  const db = await getDBConnection();
  const results = await db.executeSql('SELECT * FROM users WHERE synced = 0;');
  const unsynced = [];
  results.forEach(result => {
    for (let i = 0; i < result.rows.length; i++) {
      unsynced.push(result.rows.item(i));
    }
  });
  return unsynced;
};