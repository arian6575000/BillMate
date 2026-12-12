// SQLite schema + migrations (PRAGMA user_version). Money is integer minor units (paisa).
// All SQL goes through the small `Db` interface so it runs on expo-sqlite (app) and node:sqlite (tests).
export interface Db {
  execAsync(sql: string): Promise<void>;
  runAsync(sql: string, params?: any[]): Promise<{ lastInsertRowId: number; changes: number }>;
  getAllAsync<T>(sql: string, params?: any[]): Promise<T[]>;
  getFirstAsync<T>(sql: string, params?: any[]): Promise<T | null>;
  withTransactionAsync(task: () => Promise<void>): Promise<void>;
}

const MIGRATIONS: string[] = [
  `
  CREATE TABLE kv (k TEXT PRIMARY KEY NOT NULL, v TEXT NOT NULL);
  CREATE TABLE categories (id TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL, deleted INTEGER NOT NULL DEFAULT 0);
  CREATE TABLE products (
    id TEXT PRIMARY KEY NOT NULL, category_id TEXT, name TEXT NOT NULL, price INTEGER NOT NULL, cost INTEGER NOT NULL DEFAULT 0,
    icon TEXT NOT NULL DEFAULT 'fast-food', available INTEGER NOT NULL DEFAULT 1, deleted INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE bills (
    id TEXT PRIMARY KEY NOT NULL, number INTEGER NOT NULL UNIQUE, created_at INTEGER NOT NULL,
    order_type TEXT NOT NULL, customer_name TEXT NOT NULL DEFAULT '', customer_phone TEXT NOT NULL DEFAULT '',
    subtotal INTEGER NOT NULL, discount INTEGER NOT NULL, tax INTEGER NOT NULL, total INTEGER NOT NULL, cost_total INTEGER NOT NULL,
    method TEXT NOT NULL, received INTEGER NOT NULL DEFAULT 0, attachment TEXT NOT NULL DEFAULT '', voided INTEGER NOT NULL DEFAULT 0
  );
  CREATE INDEX idx_bills_at ON bills(created_at);
  CREATE TABLE bill_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT, bill_id TEXT NOT NULL, name TEXT NOT NULL,
    qty INTEGER NOT NULL, price INTEGER NOT NULL, cost INTEGER NOT NULL DEFAULT 0
  );
  CREATE INDEX idx_items_bill ON bill_items(bill_id);
  CREATE TABLE expenses (id TEXT PRIMARY KEY NOT NULL, title TEXT NOT NULL, amount INTEGER NOT NULL, created_at INTEGER NOT NULL, deleted INTEGER NOT NULL DEFAULT 0);
  CREATE INDEX idx_expenses_at ON expenses(created_at);
  `,
  // v2: optional product photo (file uri in app storage)
  `ALTER TABLE products ADD COLUMN image TEXT NOT NULL DEFAULT '';`,
  // v3: optional per-bill reference (vehicle no., IMEI, table no.... depends on the business type)
  `ALTER TABLE bills ADD COLUMN ref TEXT NOT NULL DEFAULT '';`,
];

export async function migrate(d: Db): Promise<void> {
  const row = await d.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  let v = row?.user_version ?? 0;
  while (v < MIGRATIONS.length) {
    await d.withTransactionAsync(async () => {
      await d.execAsync(MIGRATIONS[v]);
      await d.execAsync(`PRAGMA user_version = ${v + 1}`);
    });
    v++;
  }
}
