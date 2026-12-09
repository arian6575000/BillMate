// New bill: product grid, cart and checkout.
import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, Chip, ChipRow, Divider, EmptyState, Field, Grid, IconTile, Page, Row, SearchBar, Segmented, Sheet, Soft, Stepper, Txt, color, radius, shadow, tap, toneOf, useLayout, type IconName } from '../design';
import { useStore } from '../ctx/Store';
import { useApp } from '../ctx/AppContext';
import { useLoad } from '../lib/hooks';
import { createBill, listCategories, listProducts, totals, type Method, type OrderType } from '../db/repo';
import { moneyMinor, parseMinor } from '../lib/format';
import { removeProof } from '../lib/attachments';
import { ProofPicker } from '../ui/ProofPicker';

export default function Sell() {
  const { db, shop, cart, add, setQty, clearCart } = useStore(); const { toast } = useApp(); const L = useLayout();
  const [q, setQ] = useState(''); const [cat, setCat] = useState('all'); const [open, setOpen] = useState(false); const [busy, setBusy] = useState(false);
  const [type, setType] = useState<OrderType>('takeaway'); const [method, setMethod] = useState<Method>('cash');
  const [name, setName] = useState(''); const [phone, setPhone] = useState('');
  const [discount, setDiscount] = useState(''); const [received, setReceived] = useState(''); const [proof, setProof] = useState('');
  const [d] = useLoad(async () => ({ cats: await listCategories(db), products: (await listProducts(db)).filter((p) => p.available) }), [db]);

  const products = (d?.products ?? []).filter((p) => (cat === 'all' || p.category_id === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase()));
  const t = totals(cart, parseMinor(discount) ?? 0, shop.taxBps);
  const count = cart.reduce((n, l) => n + l.qty, 0);
  const got = parseMinor(received);
  const setProofUri = (uri: string) => { if (proof && proof !== uri) removeProof(proof); setProof(uri); };
  const reset = () => { clearCart(); setType('takeaway'); setMethod('cash'); setName(''); setPhone(''); setDiscount(''); setReceived(''); setProof(''); setOpen(false); };

  const checkout = async () => {
    if (discount.trim() && parseMinor(discount) === null) { toast('Discount is not a valid amount', 'error'); return; }
    if (method === 'cash' && received.trim() && (got === null || got < t.total)) { toast('Cash received is less than the total', 'error'); return; }
    setBusy(true);
    try {
      const id = await createBill(db, { orderType: type, customerName: name, customerPhone: phone, discount: t.discount, taxBps: shop.taxBps, method, received: got ?? t.total, attachment: proof, items: cart });
      if (method !== 'online') removeProof(proof);
      tap('success'); reset();
      router.push({ pathname: '/bill/[id]', params: { id } });
    } catch (e: any) { toast(e?.message ?? 'Could not save the bill', 'error'); } finally { setBusy(false); }
  };

  const lines = cart.map((l) => (
    <Row key={l.id} justify="space-between">
      <View style={{ flex: 1 }}><Txt v="bodyM" lines={1}>{l.name}</Txt><Soft>{moneyMinor(l.price * l.qty)}</Soft></View>
      <Stepper value={l.qty} onChange={(n) => setQty(l.id, n)} max={999} size={34} />
    </Row>
  ));
  const summary = (
    <View style={{ gap: 6 }}>
      <Row justify="space-between"><Soft>Subtotal</Soft><Txt num>{moneyMinor(t.subtotal)}</Txt></Row>
      {t.discount ? <Row justify="space-between"><Soft>Discount</Soft><Txt num color={color.danger}>-{moneyMinor(t.discount)}</Txt></Row> : null}
      {t.tax ? <Row justify="space-between"><Soft>Tax ({shop.taxBps / 100}%)</Soft><Txt num>{moneyMinor(t.tax)}</Txt></Row> : null}
      <Divider />
      <Row justify="space-between"><Txt v="h2">Total</Txt><Txt v="h2" num color={color.primary}>{moneyMinor(t.total)}</Txt></Row>
    </View>
  );

  const grid = (
    <ScrollView contentContainerStyle={{ paddingHorizontal: L.gutter, paddingBottom: 96, gap: 12 }} keyboardShouldPersistTaps="handled">
      <SearchBar value={q} onChangeText={setQ} placeholder="Search products" />
      <ChipRow><Chip label="All" selected={cat === 'all'} onPress={() => setCat('all')} />{(d?.cats ?? []).map((c) => <Chip key={c.id} label={c.name} selected={cat === c.id} onPress={() => setCat(c.id)} />)}</ChipRow>
      {products.length ? (
        <Grid min={L.cls === 'compact' ? 140 : 160} gap={10}>{products.map((p) => {
          const n = cart.find((l) => l.id === p.id)?.qty ?? 0;
          return (
            <Pressable key={p.id} accessibilityLabel={`Add ${p.name}`} onPress={() => { tap(); add(p); }} style={({ pressed }) => ({ backgroundColor: color.surface, borderRadius: radius.lg, borderWidth: 2, borderColor: n ? color.primary : color.line, padding: 12, gap: 10, ...shadow.sm, transform: [{ scale: pressed ? 0.97 : 1 }] })}>
              <Row justify="space-between" align="flex-start"><IconTile icon={p.icon as IconName} size={48} tone={toneOf(p.category_id ?? p.id)} />{n ? <View style={{ backgroundColor: color.primary, borderRadius: 13, minWidth: 26, height: 26, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 7 }}><Txt v="smallM" color="#fff">{n}</Txt></View> : null}</Row>
              <Txt v="bodyM" lines={2} style={{ minHeight: 42 }}>{p.name}</Txt>
              <View style={{ alignSelf: 'flex-start', backgroundColor: color.primaryTint, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 }}><Txt v="smallM" num color={color.primaryDark}>{moneyMinor(p.price)}</Txt></View>
            </Pressable>
          );
        })}</Grid>
      ) : <Card><EmptyState icon="fast-food-outline" title="Nothing to sell yet" text="Add products first, then tap them here." action="Go to products" onAction={() => router.push('/products')} /></Card>}
    </ScrollView>
  );

  return (
    <Page title="New bill" subtitle="Point of sale" fill right={cart.length ? <Button size="sm" variant="ghost" icon="trash-outline" label="Clear" onPress={reset} /> : undefined}>
      <View style={{ flex: 1, flexDirection: 'row' }}>
        <View style={{ flex: 1 }}>
          {grid}
          {!L.wide && cart.length ? (
            <Pressable accessibilityRole="button" accessibilityLabel="View cart" onPress={() => { tap('medium'); setOpen(true); }} style={{ position: 'absolute', left: L.gutter, right: L.gutter, bottom: 14, height: 62, borderRadius: radius.xl, backgroundColor: color.hero, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, gap: 12, ...shadow.md }}>
              <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: color.primary, alignItems: 'center', justifyContent: 'center' }}><Txt v="h3" color="#fff">{count}</Txt></View>
              <View style={{ flex: 1 }}><Txt v="tiny" color="#9FD3CC">View cart</Txt><Txt v="h3" color="#fff" num>{moneyMinor(t.total)}</Txt></View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: color.accent, borderRadius: radius.pill, paddingHorizontal: 16, height: 40 }}><Txt v="smallM" color={color.ink}>Checkout</Txt></View>
            </Pressable>
          ) : null}
        </View>
        {L.wide ? (
          <View style={{ width: 360, padding: 16, backgroundColor: color.surface, borderLeftWidth: 1, borderColor: color.line, gap: 12 }}>
            <Txt v="h2">Cart</Txt>
            <ScrollView contentContainerStyle={{ gap: 12 }}>{cart.length ? lines : <Soft>Tap a product to add it.</Soft>}</ScrollView>
            {summary}
            <Button size="lg" label="Checkout" icon="card" onPress={() => setOpen(true)} disabled={!cart.length} />
          </View>
        ) : null}
      </View>

      <Sheet visible={open && cart.length > 0} onClose={() => setOpen(false)} title="Checkout" scroll
        footer={<Button size="lg" icon="checkmark-circle" label={`Save bill · ${moneyMinor(t.total)}`} onPress={checkout} loading={busy} />}>
        {lines}
        <Divider />
        <Segmented items={[['takeaway', 'Takeaway'], ['dinein', 'Dine in'], ['delivery', 'Delivery']]} value={type} onChange={setType} />
        <Row align="flex-start">
          <View style={{ flex: 1, minWidth: 0 }}><Field label="Customer (optional)" value={name} onChangeText={setName} /></View>
          <View style={{ flex: 1, minWidth: 0 }}><Field label="Phone (optional)" value={phone} onChangeText={setPhone} keyboardType="phone-pad" /></View>
        </Row>
        <Field label="Discount" prefix="Rs" value={discount} onChangeText={setDiscount} keyboardType="decimal-pad" />
        <Txt v="smallM" color={color.soft}>Payment method</Txt>
        <Segmented items={[['cash', 'Cash'], ['online', 'Online']]} value={method} onChange={setMethod} />
        {method === 'cash' ? (
          <Field label="Cash received (optional)" prefix="Rs" value={received} onChangeText={setReceived} keyboardType="decimal-pad" hint={got !== null && got >= t.total ? `Change: ${moneyMinor(got - t.total)}` : undefined} />
        ) : <ProofPicker uri={proof} onChange={setProofUri} />}
        {summary}
      </Sheet>
    </Page>
  );
}
