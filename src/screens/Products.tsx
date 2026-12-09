import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button, Card, Chip, ChipRow, EmptyState, Field, IconTile, ListCard, ListRow, Page, Row, SearchBar, Segmented, Sheet, Switch, Txt, color, type IconName } from '../design';
import { useStore } from '../ctx/Store';
import { useApp } from '../ctx/AppContext';
import { useLoad } from '../lib/hooks';
import { deleteCategory, deleteProduct, listCategories, listProducts, newId, saveCategory, saveProduct, type Product } from '../db/repo';
import { moneyMinor, parseMinor } from '../lib/format';
import { PRODUCT_ICONS } from '../lib/icons';

type Form = { id?: string; name: string; price: string; cost: string; cat: string; icon: string; available: boolean };
type Cat = { id?: string; name: string };

export default function Products() {
  const { db } = useStore(); const { toast, confirm } = useApp();
  const [tab, setTab] = useState<'items' | 'cats'>('items');
  const [q, setQ] = useState(''); const [form, setForm] = useState<Form | null>(null); const [cat, setCat] = useState<Cat | null>(null);
  const [d, reload] = useLoad(async () => ({ cats: await listCategories(db), products: await listProducts(db) }), [db]);
  const cats = d?.cats ?? [], products = (d?.products ?? []).filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase()));

  const blank = (): Form => ({ name: '', price: '', cost: '', cat: cats[0]?.id ?? '', icon: 'fast-food', available: true });
  const edit = (p: Product) => setForm({ id: p.id, name: p.name, price: String(p.price / 100), cost: p.cost ? String(p.cost / 100) : '', cat: p.category_id ?? '', icon: p.icon, available: !!p.available });
  const save = async () => {
    if (!form) return;
    const price = parseMinor(form.price), cost = form.cost.trim() ? parseMinor(form.cost) : 0;
    if (price === null || cost === null) { toast('Enter a valid amount, e.g. 450 or 450.50', 'error'); return; }
    await saveProduct(db, { id: form.id ?? newId(), name: form.name, price, cost, category_id: form.cat || null, icon: form.icon, available: form.available ? 1 : 0 });
    setForm(null); await reload();
  };
  const remove = async () => {
    if (!form?.id || !(await confirm('Delete this product? Old bills keep their history.', { danger: true, okLabel: 'Delete' }))) return;
    await deleteProduct(db, form.id); setForm(null); await reload();
  };
  const saveCat = async () => { if (!cat) return; await saveCategory(db, { id: cat.id ?? newId(), name: cat.name }); setCat(null); await reload(); };
  const removeCat = async () => {
    if (!cat?.id || !(await confirm('Delete this category? Its products stay.', { danger: true, okLabel: 'Delete' }))) return;
    await deleteCategory(db, cat.id); setCat(null); await reload();
  };
  const onAdd = () => (tab === 'items' ? setForm(blank()) : setCat({ name: '' }));

  return (
    <Page title="Products" subtitle="Catalogue" onRefresh={reload} right={<Button size="sm" icon="add" label={tab === 'items' ? 'Product' : 'Category'} onPress={onAdd} />}>
      <Segmented items={[['items', 'Products'], ['cats', 'Categories']]} value={tab} onChange={setTab} />
      <View style={{ height: 12 }} />
      {tab === 'items' ? <>
        <SearchBar value={q} onChangeText={setQ} placeholder="Search products" />
        <View style={{ height: 12 }} />
        {products.length ? (
          <ListCard>{products.map((p, i) => (
            <ListRow key={p.id} last={i === products.length - 1} leading={<IconTile icon={p.icon as IconName} size={44} tone={p.available ? 'primary' : 'danger'} />}
              title={p.name} sub={`${cats.find((c) => c.id === p.category_id)?.name ?? 'No category'}${p.available ? '' : ' · Unavailable'}`}
              trailing={<Txt v="h3" num>{moneyMinor(p.price)}</Txt>} chevron onPress={() => edit(p)} />
          ))}</ListCard>
        ) : <Card><EmptyState icon="cube-outline" title="No products" text="Add your items with their prices." action="Add product" onAction={() => setForm(blank())} /></Card>}
      </> : cats.length ? (
        <ListCard>{cats.map((c, i) => <ListRow key={c.id} last={i === cats.length - 1} leading={<IconTile icon="albums" size={44} tone="violet" />} title={c.name} sub={`${d!.products.filter((p) => p.category_id === c.id).length} products`} chevron onPress={() => setCat(c)} />)}</ListCard>
      ) : <Card><EmptyState icon="albums-outline" title="No categories" text="Group products, e.g. Burgers, Drinks, Deals." action="Add category" onAction={onAdd} /></Card>}

      <Sheet visible={!!form} onClose={() => setForm(null)} title={form?.id ? 'Edit product' : 'New product'} scroll>
        {form ? <>
          <Field label="Name" value={form.name} onChangeText={(name) => setForm({ ...form, name })} />
          <Row align="flex-start">
            <View style={{ flex: 1, minWidth: 0 }}><Field label="Sale price" prefix="Rs" keyboardType="decimal-pad" value={form.price} onChangeText={(price) => setForm({ ...form, price })} /></View>
            <View style={{ flex: 1, minWidth: 0 }}><Field label="Cost (optional)" prefix="Rs" keyboardType="decimal-pad" value={form.cost} onChangeText={(cost) => setForm({ ...form, cost })} /></View>
          </Row>
          {cats.length ? <View style={{ gap: 6 }}><Txt v="smallM" color={color.soft}>Category</Txt><ChipRow>{cats.map((c) => <Chip key={c.id} label={c.name} selected={form.cat === c.id} onPress={() => setForm({ ...form, cat: c.id })} />)}</ChipRow></View> : null}
          <View style={{ gap: 6 }}>
            <Txt v="smallM" color={color.soft}>Icon</Txt>
            <Row wrap gap={8}>{PRODUCT_ICONS.map((n) => (
              <Pressable key={n} accessibilityLabel={n} onPress={() => setForm({ ...form, icon: n })} style={{ width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: form.icon === n ? color.primary : color.primaryTint }}>
                <Ionicons name={n} size={22} color={form.icon === n ? '#fff' : color.primary} />
              </Pressable>
            ))}</Row>
          </View>
          <Switch label="Available for sale" value={form.available} onChange={(available) => setForm({ ...form, available })} />
          <Button label="Save" icon="checkmark" size="lg" onPress={save} disabled={!form.name.trim() || !form.price.trim()} />
          {form.id ? <Button label="Delete" variant="danger" onPress={remove} /> : null}
        </> : null}
      </Sheet>
      <Sheet visible={!!cat} onClose={() => setCat(null)} title={cat?.id ? 'Edit category' : 'New category'}>
        {cat ? <>
          <Field label="Name" value={cat.name} onChangeText={(name) => setCat({ ...cat, name })} />
          <Button label="Save" icon="checkmark" onPress={saveCat} disabled={!cat.name.trim()} />
          {cat.id ? <Button label="Delete" variant="danger" onPress={removeCat} /> : null}
        </> : null}
      </Sheet>
    </Page>
  );
}
