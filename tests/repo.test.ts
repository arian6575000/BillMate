import assert from 'node:assert/strict';
import { createNodeDb } from './nodeDb';
import { migrate } from '../src/db/schema';
import { addExpense, createBill, deleteCategory, getBill, getShop, listProducts, saveCategory, saveProduct, saveShop, stats, totals, voidBill, DEFAULT_SHOP } from '../src/db/repo';
import { receiptHtml, receiptText } from '../src/lib/receipt';
import { range } from '../src/lib/range';
import { CREDIT } from '../src/lib/brand';

(async () => {
  const db = createNodeDb();
  await migrate(db); await migrate(db);

  assert.deepEqual(totals([{ qty: 2, price: 50000 }], 10000, 1600), { subtotal: 100000, discount: 10000, tax: 14400, total: 104400 });
  assert.equal(totals([{ qty: 1, price: 100 }], 999, 0).total, 0);

  await saveShop(db, { ...DEFAULT_SHOP, name: 'Cafe <One>' });
  const shop = await getShop(db);
  assert.equal(shop.name, 'Cafe <One>');

  await saveCategory(db, { id: 'c', name: 'Burgers' });
  await saveProduct(db, { id: 'p', category_id: 'c', name: 'Zinger', price: 45000, cost: 25000, icon: 'fast-food', available: 1 });
  await deleteCategory(db, 'c');
  assert.equal((await listProducts(db))[0].category_id, null);
  assert.equal((await listProducts(db))[0].image, '');
  await saveProduct(db, { id: 'p', category_id: null, name: 'Zinger', price: 45000, cost: 25000, icon: 'fast-food', available: 1, image: 'file:///photo.jpg' });
  assert.equal((await listProducts(db))[0].image, 'file:///photo.jpg');

  const items = [{ name: 'Zinger', qty: 2, price: 45000, cost: 25000 }];
  const base = { orderType: 'takeaway' as const, customerName: '', customerPhone: '', discount: 0, taxBps: 0, items };
  const a = await createBill(db, { ...base, method: 'cash', received: 100000, attachment: 'file:///x.jpg' });
  const b = await createBill(db, { ...base, method: 'online', received: 0, attachment: 'file:///proof.jpg' });
  await assert.rejects(createBill(db, { ...base, items: [], method: 'cash', received: 0, attachment: '' }));
  const A = (await getBill(db, a))!, B = (await getBill(db, b))!;
  assert.equal(A.bill.number, 1); assert.equal(B.bill.number, 2);
  assert.equal(A.bill.attachment, ''); // cash bills carry no attachment
  assert.equal(B.bill.attachment, 'file:///proof.jpg'); assert.equal(B.bill.received, 90000);

  await addExpense(db, 'Gas', 10000);
  let s = await stats(db, ...range('today'));
  assert.deepEqual([s.sales, s.bills, s.cash, s.online, s.expenses, s.profit], [180000, 2, 90000, 90000, 10000, 70000]);
  assert.deepEqual(s.top.map((t) => [t.name, t.qty]), [['Zinger', 4]]);
  await voidBill(db, b);
  s = await stats(db, ...range('today'));
  assert.deepEqual([s.sales, s.bills, s.online], [90000, 1, 0]);

  for (const paper of ['58', '80'] as const) {
    const text = receiptText({ ...shop, paper }, A.bill, A.items);
    assert.ok(text.includes('Bill #1') && text.includes('Change'));
    assert.ok(text.split('\n').every((l) => l.length <= (paper === '58' ? 32 : 48)), 'receipt line too wide');
    assert.ok(text.includes('03286575000'));
  }
  const html = receiptHtml(shop, A.bill, A.items);
  assert.ok(html.includes('Cafe &lt;One&gt;') && html.includes(CREDIT));
  console.log('repo.test.ts OK');
})().catch((e) => { console.error(e); process.exit(1); });
