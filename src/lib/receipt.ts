// Bill layouts: PDF (HTML), plain text (thermal printer and WhatsApp). Pure, unit-tested.
import type { Bill, BillItem, Shop } from '../db/repo';
import { CREDIT } from './brand';
import { moneyMinor } from './format';
import { dateTime } from './range';
import { getProfile, typeLabel } from '../business';

// Printed and PDF bills stay in English: thermal printers only take ASCII text.
const kind = (shop: Shop, bill: Bill) => typeLabel(getProfile(shop.business), bill.order_type);
const refLabel = (shop: Shop) => getProfile(shop.business)?.ref?.en ?? 'Ref';
const amt = (n: number) => moneyMinor(n).replace(/^(-?)Rs /, '$1').replace(/\.00$/, '');

/** Fixed-width receipt: 32 columns on 58 mm paper, 48 on 80 mm. */
export function receiptText(shop: Shop, bill: Bill, items: BillItem[]): string {
  const w = shop.paper === '80' ? 48 : 32;
  const line = '-'.repeat(w);
  const center = (s: string) => ' '.repeat(Math.max(0, Math.floor((w - s.length) / 2))) + s.slice(0, w);
  const pair = (l: string, r: string) => l.slice(0, Math.max(0, w - r.length - 1)).padEnd(w - r.length) + r;
  const out = [center(shop.name || 'BillMate')];
  if (shop.address) out.push(center(shop.address));
  if (shop.phone) out.push(center(shop.phone));
  out.push(line, pair(`Bill #${bill.number}`, kind(shop, bill)), dateTime(bill.created_at));
  if (bill.ref) out.push(`${refLabel(shop)}: ${bill.ref}`);
  if (bill.customer_name || bill.customer_phone) out.push(`${bill.customer_name} ${bill.customer_phone}`.trim());
  if (bill.voided) out.push(center('*** CANCELLED ***'));
  out.push(line);
  for (const i of items) out.push(i.name.slice(0, w), pair(`  ${i.qty} x ${amt(i.price)}`, amt(i.qty * i.price)));
  out.push(line, pair('Subtotal', amt(bill.subtotal)));
  if (bill.discount) out.push(pair('Discount', `-${amt(bill.discount)}`));
  if (bill.tax) out.push(pair('Tax', amt(bill.tax)));
  out.push(pair('TOTAL Rs', amt(bill.total)), pair('Paid by', bill.method === 'cash' ? 'Cash' : 'Online'));
  if (bill.method === 'cash' && bill.received > bill.total) out.push(pair('Received', amt(bill.received)), pair('Change', amt(bill.received - bill.total)));
  out.push(line);
  if (shop.footer) out.push(center(shop.footer));
  out.push(center(CREDIT.replace('·', '-')));
  return out.join('\n');
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function receiptHtml(shop: Shop, bill: Bill, items: BillItem[]): string {
  const row = (l: string, r: string, strong = false) => `<tr class="${strong ? 'total' : ''}"><td>${esc(l)}</td><td class="r">${esc(r)}</td></tr>`;
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>
  @page{margin:12mm} body{font-family:sans-serif;color:#15172B;max-width:420px;margin:0 auto;font-size:13px}
  h1{font-size:20px;text-align:center;margin:0} .c{text-align:center;color:#555} table{width:100%;border-collapse:collapse;margin-top:10px}
  td,th{padding:5px 0;text-align:left;border-bottom:1px solid #eee} .r{text-align:right;white-space:nowrap} .total td{font-weight:bold;font-size:16px}
  .credit{margin-top:18px;border-top:1px dashed #999;padding-top:8px;text-align:center;font-size:11px;color:#666}</style></head><body>
  <h1>${esc(shop.name || 'BillMate')}</h1><div class="c">${esc([shop.address, shop.phone].filter(Boolean).join(' | '))}</div>
  <table>${row(`Bill #${bill.number}`, kind(shop, bill))}${row('Date', dateTime(bill.created_at))}${bill.ref ? row(refLabel(shop), bill.ref) : ''}
  ${bill.customer_name || bill.customer_phone ? row('Customer', `${bill.customer_name} ${bill.customer_phone}`.trim()) : ''}</table>
  ${bill.voided ? '<h1>CANCELLED</h1>' : ''}
  <table><tr><th>Item</th><th class="r">Qty x Price</th><th class="r">Amount</th></tr>
  ${items.map((i) => `<tr><td>${esc(i.name)}</td><td class="r">${i.qty} x ${amt(i.price)}</td><td class="r">${amt(i.qty * i.price)}</td></tr>`).join('')}</table>
  <table>${row('Subtotal', moneyMinor(bill.subtotal))}${bill.discount ? row('Discount', `-${moneyMinor(bill.discount)}`) : ''}${bill.tax ? row('Tax', moneyMinor(bill.tax)) : ''}
  ${row('Total', moneyMinor(bill.total), true)}${row('Paid by', bill.method === 'cash' ? 'Cash' : 'Online')}</table>
  <p class="c">${esc(shop.footer)}</p><div class="credit">${esc(CREDIT)}</div></body></html>`;
}
