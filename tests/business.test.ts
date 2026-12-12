// Business profiles: data sanity, Urdu coverage, translation, vocabulary and catalogue seeding.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PROFILES, getProfile, typeLabel } from '../src/business';
import { configure, tr, translate } from '../src/lib/tr';
import { D } from '../src/lib/dict';
import { D_UR } from '../src/lib/urdu';
import { migrate } from '../src/db/schema';
import { createBill, listCategories, listProducts, seedCatalogue, getBill } from '../src/db/repo';
import { createNodeDb } from './nodeDb';

const glyphs = JSON.parse(readFileSync('node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/glyphmaps/Ionicons.json', 'utf8')) as Record<string, number>;
const URDU = /[؀-ۿ]/;

// every profile: unique id, valid icons, Urdu text really is Urdu, sane prices
const ids = new Set<string>();
for (const p of PROFILES) {
  assert.ok(!ids.has(p.id), `duplicate id ${p.id}`); ids.add(p.id);
  assert.ok(glyphs[p.icon] !== undefined, `${p.id}: bad icon ${p.icon}`);
  for (const b of [p.name, p.about, p.item, p.items, ...(p.ref ? [p.ref] : [])]) assert.ok(b.en && URDU.test(b.ur), `${p.id}: missing Urdu for ${b.en}`);
  assert.ok(p.types.length >= 2, `${p.id}: needs order types`);
  assert.equal(new Set(p.types.map((t) => t[0])).size, p.types.length, `${p.id}: duplicate order type key`);
  for (const [, en, ur] of p.types) assert.ok(en && URDU.test(ur), `${p.id}: order type ${en}`);
  for (const c of p.cats) {
    assert.ok(glyphs[c.icon] !== undefined, `${p.id}/${c.en}: bad icon ${c.icon}`);
    assert.ok(URDU.test(c.ur), `${p.id}/${c.en}: category Urdu`);
    for (const [en, ur, rs] of c.items) { assert.ok(en && URDU.test(ur), `${p.id}/${en}: item Urdu`); assert.ok(Number.isInteger(rs) && rs > 0, `${p.id}/${en}: price`); }
  }
}
assert.ok(PROFILES.length >= 15);
assert.equal(getProfile('carwash')?.ref?.en, 'Vehicle no.');
assert.equal(getProfile('nope'), undefined);

// order type labels, including bills saved before profiles existed
assert.equal(typeLabel(getProfile('carwash'), 'pickup'), 'Pickup & drop');
assert.equal(typeLabel(getProfile('carwash'), 'takeaway'), 'Takeaway');
assert.equal(typeLabel(getProfile('carwash'), 'dinein', 'ur'), 'ڈائن اِن');
assert.equal(typeLabel(undefined, 'mystery'), 'mystery');

// every licence/PIN message has an Urdu version
for (const k of Object.keys(D)) assert.ok(URDU.test(D_UR[k] ?? ''), `dict key ${k} has no Urdu`);

// translation + vocabulary
configure({ lang: 'en', business: 'carwash' });
assert.equal(tr('Products'), 'Services'); assert.equal(tr('Add product'), 'Add service'); assert.equal(tr('Search products'), 'Search services'); assert.equal(tr('Cash'), 'Cash');
configure({ business: 'pharmacy' });
assert.equal(tr('No products'), 'No medicines');
configure({ lang: 'ur', business: 'carwash' });
assert.equal(tr('Products'), 'سروسز'); assert.equal(tr('Add product'), 'سروس شامل کریں'); assert.equal(tr('Bill #12'), 'بل #12');
assert.equal(tr('Cash'), 'نقد'); assert.equal(tr('Burger'), 'Burger'); assert.equal(tr('3 products'), '3 سروسز');
assert.equal(translate('wrongPin'), 'غلط پن');
configure({ business: 'restaurant' });
assert.equal(tr('Products'), 'ڈشز');

// seeding: only into an empty shop, prices in minor units, in the chosen language; bills keep the reference
async function seedTest() {
  const db = createNodeDb(); await migrate(db);
  const wash = getProfile('carwash')!;
  const cats = wash.cats.map((c) => ({ name: c.ur, icon: c.icon, items: c.items.map((x) => ({ name: x[1], price: x[2] * 100 })) }));
  const n = await seedCatalogue(db, cats);
  assert.equal(n, wash.cats.reduce((s, c) => s + c.items.length, 0));
  const prods = await listProducts(db);
  assert.equal(prods.length, n); assert.equal((await listCategories(db)).length, wash.cats.length);
  assert.ok(URDU.test(prods[0].name)); assert.equal(prods.find((p) => p.name === 'بیسک واش')?.price, 50000);
  assert.equal(await seedCatalogue(db, cats), 0, 'second seed must do nothing');
  assert.equal(await seedCatalogue((await (async () => { const d = createNodeDb(); await migrate(d); return d; })()), []), 0, 'empty profile seeds nothing');
  const id = await createBill(db, { orderType: 'pickup', ref: ' LEB-1234 ', customerName: '', customerPhone: '', discount: 0, taxBps: 0, method: 'cash', received: 0, attachment: '', items: [{ name: 'x', qty: 1, price: 500, cost: 0 }] });
  const b = (await getBill(db, id))!.bill;
  assert.equal(b.ref, 'LEB-1234'); assert.equal(b.order_type, 'pickup');
}
seedTest().then(() => console.log('business.test.ts OK'), (e) => { console.error(e); process.exit(1); });
