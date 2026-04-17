import * as SQLite from 'expo-sqlite';
import { Transaction } from '@/src/store/useAppStore';

let dbInstance: SQLite.SQLiteDatabase | null = null;

export const initDB = async () => {
  if (dbInstance) return dbInstance;
  dbInstance = await SQLite.openDatabaseAsync('spendwise.db');

  await dbInstance.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS transactions (
      id TEXT PRIMARY KEY NOT NULL,
      amount REAL NOT NULL,
      category TEXT NOT NULL,
      date TEXT NOT NULL,
      title TEXT NOT NULL
    );
  `);

  return dbInstance;
};

export const getDB = async (): Promise<SQLite.SQLiteDatabase> => {
  if (!dbInstance) {
    return await initDB();
  }
  return dbInstance;
};

export const insertTransactionDb = async (tx: Transaction) => {
  const db = await getDB();
  await db.runAsync(
    'INSERT INTO transactions (id, amount, category, date, title) VALUES (?, ?, ?, ?, ?)',
    tx.id, tx.amount, tx.category, tx.date, tx.title
  );
};

export const deleteTransactionDb = async (id: string) => {
  const db = await getDB();
  await db.runAsync('DELETE FROM transactions WHERE id = ?', id);
};

export const loadTransactionsDb = async (): Promise<Transaction[]> => {
  const db = await getDB();
  const allRows = await db.getAllAsync<Transaction>('SELECT * FROM transactions ORDER BY rowid DESC');
  return allRows;
};
