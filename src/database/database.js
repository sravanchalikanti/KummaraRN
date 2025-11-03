import SQLite from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

export const getDBConnection = async () => {
  try {
    const db = await SQLite.openDatabase({ name: 'app_data.db', location: 'default' });
    console.log('📂 Database connected');
    return db;
  } catch (error) {
    console.error('❌ Error connecting to DB:', error);
    throw Error('Database connection failed');
  }
};

export const closeDBConnection = async (db) => {
  if (db) {
    await db.close();
    console.log('🔒 Database closed');
  }
};