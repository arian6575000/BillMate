import React, { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Card, EmptyState, Grid, HeroCard, HeroStat, IconTile, KpiTile, ListCard, ListRow, Page, QuickAction, Row, SectionHeader, Segmented, Soft, Txt, color, radius } from '../design';
import { useStore } from '../ctx/Store';
import { useCan } from '../license/LicenseGate';
import { useLoad } from '../lib/hooks';
import { listBills, stats } from '../db/repo';
import { dateTime, PERIODS, range, type Period } from '../lib/range';
import { moneyMinor } from '../lib/format';
import { CREDIT } from '../lib/brand';

const greeting = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };

export default function Home() {
  const { db, shop } = useStore(); const can = useCan();
  const [period, setPeriod] = useState<Period>('today');
  const [d, reload] = useLoad(async () => { const r = range(period); return { s: await stats(db, ...r), recent: (await listBills(db, ...r)).slice(0, 5) }; }, [db, period]);
  const s = d?.s, reports = can('billing.reports'), expenses = can('billing.expenses');
  const topMax = Math.max(1, ...(s?.top.map((t) => t.qty) ?? [1]));
  return (
    <Page title={shop.name || 'BillMate'} subtitle={greeting()} onRefresh={reload} large>
      <Segmented items={PERIODS} value={period} onChange={setPeriod} />
      <View style={{ height: 14 }} />
      <HeroCard label="Total sales" value={moneyMinor(s?.sales)}>
        <Row style={{ marginTop: 16 }} gap={10}>
          <HeroStat icon="receipt-outline" label="Bills" value={String(s?.bills ?? 0)} />
          <HeroStat icon="stats-chart-outline" label="Average bill" value={moneyMinor(s?.bills ? Math.round(s.sales / s.bills) : 0)} />
        </Row>
      </HeroCard>
      <View style={{ height: 14 }} />
      <Row gap={10}>
        <QuickAction icon="add-circle" label="New bill" onPress={() => router.navigate('/sell')} />
        <QuickAction icon="cube" label="Products" tone="info" onPress={() => router.navigate('/products')} />
        <QuickAction icon="receipt" label="History" tone="violet" onPress={() => router.navigate('/history')} />
        {expenses ? <QuickAction icon="wallet" label="Expenses" tone="warning" onPress={() => router.push('/expenses')} /> : null}
      </Row>
      <SectionHeader title="Overview" />
      <Grid min={150}>
        <KpiTile icon="cash" tone="success" label="Cash sales" value={moneyMinor(s?.cash)} />
        <KpiTile icon="phone-portrait" tone="info" label="Online sales" value={moneyMinor(s?.online)} />
        {expenses ? <KpiTile icon="wallet" tone="warning" label="Expenses" value={moneyMinor(s?.expenses)} onPress={() => router.push('/expenses')} /> : null}
        {reports ? <KpiTile icon="trending-up" tone="violet" label="Net profit" value={moneyMinor(s?.profit)} sub="After cost and expenses" /> : null}
      </Grid>
      <SectionHeader title="Top selling" />
      {s?.top.length ? (
        <Card pad={6}>{s.top.map((t, i) => (
          <View key={t.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10 }}>
            <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: i === 0 ? color.accent : color.primaryTint, alignItems: 'center', justifyContent: 'center' }}><Txt v="smallM" color={i === 0 ? color.ink : color.primaryDark}>{i + 1}</Txt></View>
            <View style={{ flex: 1, gap: 6 }}>
              <Row justify="space-between"><Txt v="bodyM" lines={1} style={{ flex: 1 }}>{t.name}</Txt><Txt v="smallM" color={color.soft} num>{`${t.qty} sold`}</Txt></Row>
              <View style={{ height: 6, borderRadius: 3, backgroundColor: color.primaryTint }}><View style={{ width: `${Math.max(6, (t.qty / topMax) * 100)}%`, height: 6, borderRadius: 3, backgroundColor: color.primary }} /></View>
            </View>
          </View>
        ))}</Card>
      ) : <Card><EmptyState icon="stats-chart-outline" title="No sales yet" text="Sales for this period appear here." /></Card>}
      <SectionHeader title="Recent bills" action={d?.recent.length ? 'See all' : undefined} onAction={() => router.navigate('/history')} />
      {d?.recent.length ? (
        <ListCard>{d.recent.map((b, i) => (
          <ListRow key={b.id} last={i === d.recent.length - 1} leading={<IconTile icon={b.voided ? 'close-circle' : b.method === 'cash' ? 'cash' : 'phone-portrait'} size={40} tone={b.voided ? 'danger' : b.method === 'cash' ? 'success' : 'info'} />}
            title={`Bill #${b.number}`} sub={dateTime(b.created_at)} trailing={<Txt v="bodyM" num color={b.voided ? color.faint : color.ink}>{moneyMinor(b.total)}</Txt>}
            onPress={() => router.push({ pathname: '/bill/[id]', params: { id: b.id } })} />
        ))}</ListCard>
      ) : <Soft>No bills in this period.</Soft>}
      <Soft center style={{ marginTop: 24 }}>{CREDIT}</Soft>
    </Page>
  );
}
