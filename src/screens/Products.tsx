import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button, Card, Chip, ChipRow, EmptyState, Field, Grid, IconTile, ListCard, ListRow, Page, Pill, Row, SearchBar, Segmented, Sheet, Soft, Switch, Txt, color, radius, shadow, tap, type IconName } from '../design';
import { useStore } from '../ctx/Store';
import { useApp } from '../ctx/AppContext';
import { useLoad } from '../lib/hooks';
import { deleteCategory, deleteProduct, listCategories, listProducts, newId, saveCategory, saveProduct, type Product } from '../db/repo';
import { moneyMinor, parseMinor } from '../lib/format';
import { PRODUCT_ICONS, DEFAULT_ICON } from '../lib/icons';
import { pickImage, removeProof } from '../lib/attachments';
import { ProductThumb } from '../ui/ProductThumb';

type Form = { id?: string; name: string; price: string; cost: string; cat: string; icon: string; available: boolean; image: string; origImage: string };
type Cat = { id?: string; name: string };

export default function Products() {
  const { db } = useStore(); const { toast, confirm } = useApp();
  const [tab, setTab] = useState<'items' | 'cats'>('items');
  const [q, setQ] = useState(''); const [form, setForm] = useState<Form | null>(null); const [cat, setCat] = useState<Cat | null>(null);
  const [d, reload] = useLoad(async () => ({ cats: await listCategories(db), products: await listProducts(db) }), [db]);
  const cats = d?.cats ?? [], products = (d?.products ?? []).filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase()));

  const blank = (): Form => ({ name: '', price: '', cost: '', cat: cats[0]?.id ?? '', icon: DEFAULT_ICON, available: true, image: '', origImage: '' });
  const edit = (p: Product) => setForm({ id: p.id, name: p.name, price: String(p.price / 100), cost: p.cost ? String(p.cost / 100) : '', cat: p.category_id ?? '', icon: p.icon, available: !!p.available, image: p.image ?? '', origImage: p.image ?? '' });
  const save = async () => {
    if (!form) return;
    const price = parseMinor(form.price), cost = form.cost.trim() ? parseMinor(form.cost) : 0;
    if (price === null || cost === null) { toast('Enter a valid amount, e.g. 450 or 450.50', 'error'); return; }
    await saveProduct(db, { id: form.id ?? newId(), name: form.name, price, cost, category_id: form.cat || null, icon: form.icon, available: form.available ? 1 : 0, image: form.image });
    if (form.origImage && form.origImage !== form.image) removeProof(form.origImage);
    setForm(null); await reload();
  };
  const remove = async () => {
    if (!form?.id || !(await confirm('Delete this product? Old bills keep their history.', { danger: true, okLabel: 'Delete' }))) return;
    await deleteProduct(db, form.id); removeProof(form.origImage); setForm(null); await reload();
  };
  const closeForm = () => { if (form && form.image && form.image !== form.origImage) removeProof(form.image); setForm(null); };
  const setImage = (image: string) => setForm((f) => { if (!f) return f; if (f.image && f.image !== f.origImage && f.image !== image) removeProof(f.image); return { ...f, image }; });
  const pickPhoto = async (source: 'camera' | 'gallery') => {
    try { const u = await pickImage(source, 'products', { square: true, quality: 0.6 }); if (u) setImage(u); } catch (e: any) { toast(e?.message ?? 'Could not attach the photo', 'error'); }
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
          <Grid min={150} gap={12}>{products.map((p) => (
            <Pressable key={p.id} accessibilityLabel={`Edit ${p.name}`} onPress={() => { tap(); edit(p); }} style={({ pressed }) => ({ backgroundColor: color.surface, borderRadius: radius.lg, borderWidth: 1, borderColor: color.line, overflow: 'hidden', ...shadow.sm, opacity: p.available ? 1 : 0.7, transform: [{ scale: pressed ? 0.98 : 1 }] })}>
              <View>
                <ProductThumb p={p} height={110} />
                {!p.available ? <View style={{ position: 'absolute', left: 8, top: 8 }}><Pill label="Unavailable" fg={color.danger} bg={color.dangerTint} /></View> : null}
              </View>
              <View style={{ padding: 12, gap: 2 }}>
                <Txt v="bodyM" lines={1}>{p.name}</Txt>
                <Soft lines={1}>{cats.find((c) => c.id === p.category_id)?.name ?? 'No category'}</Soft>
                <Txt v="h3" num color={color.primary} style={{ marginTop: 6 }}>{moneyMinor(p.price)}</Txt>
              </View>
            </Pressable>
          ))}</Grid>
        ) : <Card><EmptyState icon="cube-outline" title="No products" text="Add your items or services with their prices." action="Add product" onAction={() => setForm(blank())} /></Card>}
      </> : cats.length ? (
        <ListCard>{cats.map((c, i) => <ListRow key={c.id} last={i === cats.length - 1} leading={<IconTile icon="albums" size={44} tone="violet" />} title={c.name} sub={`${d!.products.filter((p) => p.category_id === c.id).length} products`} chevron onPress={() => setCat(c)} />)}</ListCard>
      ) : <Card><EmptyState icon="albums-outline" title="No categories" text="Group your items, e.g. Wash, Polish, Parts, Deals." action="Add category" onAction={onAdd} /></Card>}

      <Sheet visible={!!form} onClose={closeForm} title={form?.id ? 'Edit product' : 'New product'} scroll>
        {form ? <>
          <Row gap={14}>
            <View style={{ width: 104 }}><ProductThumb p={{ id: form.id ?? 'new', category_id: form.cat || null, icon: form.icon, image: form.image }} height={104} round={radius.lg} /></View>
            <View style={{ flex: 1, gap: 8 }}>
              <Txt v="smallM" color={color.soft}>Photo (optional)</Txt>
              <Row><Button style={{ flex: 1 }} size="sm" variant="tonal" icon="camera" label="Camera" onPress={() => pickPhoto('camera')} /><Button style={{ flex: 1 }} size="sm" variant="tonal" icon="images" label="Gallery" onPress={() => pickPhoto('gallery')} /></Row>
              {form.image ? <Button size="sm" variant="danger" icon="trash" label="Remove photo" onPress={() => setImage('')} /> : <Soft>Without a photo the icon below is shown.</Soft>}
            </View>
          </Row>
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
