// All reads and writes. Pure (no Expo imports), so it is unit-tested under Node.
import type { Db } from './schema';

export type Category = { id: string; name: string };
export type Product = { id: string; category_id: string | null; name: string; price: number; cost: number; icon: string; available: number; image?: string };
/** Key of the checkout order type; the allowed keys come from the business profile (older bills may hold 'takeaway' / 'dinein' / 'delivery'). */
export type OrderType = string;
export type Method = 'cash' | 'online';
export type Bill = {
  id: string; number: number; created_at: number; order_type: OrderType; customer_name: string; customer_phone: string;
  subtotal: number; discount: number; tax: number; total: number; cost_total: number; method: Method; received: number; attachment: string; voided: number; ref: string;
};
export type BillItem = { name: string; qty: number; price: number; cost: number };
export type Expense = { id: string; title: string; amount: number; created_at: number };
export type Shop = { name: string; address: string; phone: string; taxBps: number; footer: string; paper: '58' | '80'; printerAddress: string; printerName: string; business: string };

export const DEFAULT_SHOP: Shop = { name: '', address: '', phone: '', taxBps: 0, footer: 'Thank you, come again!', paper: '58', printerAddress: '', printerName: '', business: '' };

export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

/** Discount is clamped to the subtotal; tax applies to the discounted amount. */
export function totals(items: { qty: number; price: number }[], discount: number, taxBps: number) {
  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const d = Math.min(Math.max(0, Math.round(discount)), subtotal);
  const tax = Math.round(((subtotal - d) * taxBps) / 10000);
  return { subtotal, discount: d, tax, total: subtotal - d + tax };
}

export async function getShop(db: Db): Promise<Shop> {
  const r = await db.getFirstAsync<{ v: string }>("SELECT v FROM kv WHERE k = 'shop'");
  try { return { ...DEFAULT_SHOP, ...(r ? JSON.parse(r.v) : {}) }; } catch { return { ...DEFAULT_SHOP }; }
}
export async function saveShop(db: Db, shop: Shop) {
  await db.runAsync("INSERT OR REPLACE INTO kv (k, v) VALUES ('shop', ?)", [JSON.stringify(shop)]);
}

export const listCategories = (db: Db) => db.getAllAsync<Category>('SELECT id, name FROM categories WHERE deleted = 0 ORDER BY name');
export const listProducts = (db: Db) =>
  db.getAllAsync<Product>('SELECT id, category_id, name, price, cost, icon, available, image FROM products WHERE deleted = 0 ORDER BY name');

export async function saveCategory(db: Db, c: Category) {
  await db.runAsync('INSERT OR REPLACE INTO categories (id, name, deleted) VALUES (?, ?, 0)', [c.id, c.name.trim()]);
}
export async function deleteCategory(db: Db, id: string) {
  await db.runAsync('UPDATE categories SET deleted = 1 WHERE id = ?', [id]);
  await db.runAsync('UPDATE products SET category_id = NULL WHERE category_id = ?', [id]);
}
export async function saveProduct(db: Db, p: Product) {
  await db.runAsync('INSERT OR REPLACE INTO products (id, category_id, name, price, cost, icon, available, image, deleted) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0)',
    [p.id, p.category_id, p.name.trim(), p.price, p.cost, p.icon, p.available, p.image ?? '']);
}
export const deleteProduct = async (db: Db, id: string) => { await db.runAsync('UPDATE products SET deleted = 1 WHERE id = ?', [id]); };

export type NewBill = {
  orderType: OrderType; customerName: string; customerPhone: string; discount: number; taxBps: number;
  method: Method; received: number; attachment: string; items: BillItem[]; ref?: string;
};
export async function createBill(db: Db, b: NewBill, now = Date.now()): Promise<string> {
  if (!b.items.length) throw new Error('The cart is empty');
  const t = totals(b.items, b.discount, b.taxBps);
  const cost = b.items.reduce((s, i) => s + i.qty * i.cost, 0);
  const id = newId();
  await db.withTransactionAsync(async () => {
    const last = await db.getFirstAsync<{ n: number | null }>('SELECT MAX(number) AS n FROM bills');
    await db.runAsync(
      `INSERT INTO bills (id, number, created_at, order_type, customer_name, customer_phone, subtotal, discount, tax, total, cost_total, method, received, attachment, ref)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, (last?.n ?? 0) + 1, now, b.orderType, b.customerName.trim(), b.customerPhone.trim(), t.subtotal, t.discount, t.tax, t.total, cost,
        b.method, b.method === 'cash' ? Math.max(b.received, t.total) : t.total, b.method === 'online' ? b.attachment : '', (b.ref ?? '').trim()]);
    for (const i of b.items) await db.runAsync('INSERT INTO bill_items (bill_id, name, qty, price, cost) VALUES (?, ?, ?, ?, ?)', [id, i.name, i.qty, i.price, i.cost]);
  });
  return id;
}
export async function getBill(db: Db, id: string): Promise<{ bill: Bill; items: BillItem[] } | null> {
  const bill = await db.getFirstAsync<Bill>('SELECT * FROM bills WHERE id = ?', [id]);
  if (!bill) return null;
  return { bill, items: await db.getAllAsync<BillItem>('SELECT name, qty, price, cost FROM bill_items WHERE bill_id = ? ORDER BY id', [id]) };
}
export const listBills = (db: Db, from: number, to: number) =>
  db.getAllAsync<Bill>('SELECT * FROM bills WHERE created_at >= ? AND created_at < ? ORDER BY created_at DESC', [from, to]);
export const voidBill = async (db: Db, id: string) => { await db.runAsync('UPDATE bills SET voided = 1 WHERE id = ?', [id]); };
export const setAttachment = async (db: Db, id: string, uri: string) => { await db.runAsync('UPDATE bills SET attachment = ? WHERE id = ?', [uri, id]); };

export const listExpenses = (db: Db, from: number, to: number) =>
  db.getAllAsync<Expense>('SELECT id, title, amount, created_at FROM expenses WHERE deleted = 0 AND created_at >= ? AND created_at < ? ORDER BY created_at DESC', [from, to]);
export async function addExpense(db: Db, title: string, amount: number, now = Date.now()) {
  await db.runAsync('INSERT INTO expenses (id, title, amount, created_at) VALUES (?, ?, ?, ?)', [newId(), title.trim(), amount, now]);
}
export const deleteExpense = async (db: Db, id: string) => { await db.runAsync('UPDATE expenses SET deleted = 1 WHERE id = ?', [id]); };

export type Stats = { sales: number; bills: number; cash: number; online: number; cost: number; tax: number; expenses: number; profit: number; top: { name: string; qty: number }[] };
/** Profit = sales without tax - item cost - expenses. Cancelled bills are ignored. */
export async function stats(db: Db, from: number, to: number): Promise<Stats> {
  const r = await db.getFirstAsync<{ sales: number; bills: number; cash: number; online: number; cost: number; tax: number }>(
    `SELECT COALESCE(SUM(total),0) AS sales, COUNT(*) AS bills,
            COALESCE(SUM(CASE WHEN method='cash' THEN total ELSE 0 END),0) AS cash,
            COALESCE(SUM(CASE WHEN method='online' THEN total ELSE 0 END),0) AS online,
            COALESCE(SUM(cost_total),0) AS cost, COALESCE(SUM(tax),0) AS tax
     FROM bills WHERE voided = 0 AND created_at >= ? AND created_at < ?`, [from, to]);
  const e = await db.getFirstAsync<{ n: number }>('SELECT COALESCE(SUM(amount),0) AS n FROM expenses WHERE deleted = 0 AND created_at >= ? AND created_at < ?', [from, to]);
  const top = await db.getAllAsync<{ name: string; qty: number }>(
    `SELECT i.name AS name, SUM(i.qty) AS qty FROM bill_items i JOIN bills b ON b.id = i.bill_id
     WHERE b.voided = 0 AND b.created_at >= ? AND b.created_at < ? GROUP BY i.name ORDER BY qty DESC, i.name LIMIT 5`, [from, to]);
  const s = r!;
  const expenses = e?.n ?? 0;
  return { ...s, expenses, profit: s.sales - s.tax - s.cost - expenses, top };
}

export type SeedCategory = { name: string; icon: string; items: { name: string; price: number }[] };
/**
 * Adds a business's sample categories and items (prices in minor units). Does nothing when the shop already has any,
 * so choosing a business type later never duplicates or overwrites the owner's own items. Returns how many items were added.
 */
export async function seedCatalogue(db: Db, cats: SeedCategory[]): Promise<number> {
  const have = await db.getFirstAsync<{ n: number }>('SELECT (SELECT COUNT(*) FROM products WHERE deleted = 0) + (SELECT COUNT(*) FROM categories WHERE deleted = 0) AS n');
  if ((have?.n ?? 0) > 0 || !cats.length) return 0;
  let n = 0;
  await db.withTransactionAsync(async () => {
    for (const c of cats) {
      const cid = newId();
      await saveCategory(db, { id: cid, name: c.name });
      for (const i of c.items) { await saveProduct(db, { id: newId(), category_id: cid, name: i.name, price: i.price, cost: 0, icon: c.icon, available: 1, image: '' }); n++; }
    }
  });
  return n;
}
