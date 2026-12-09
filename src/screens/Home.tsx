import React, { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, EmptyState, Grid, HeroCard, IconTile, KpiTile, ListCard, ListRow, Page, Row, SectionHeader, Segmented, Soft, Txt, color } from '../design';
import { useStore } from '../ctx/Store';
import { useCan } from '../license/LicenseGate';
import { useLoad } from '../lib/hooks';
import { stats } from '../db/repo';
import { PERIODS, range, type Period } from '../lib/range';
import { moneyMinor } from '../lib/format';
import { CREDIT } from '../lib/brand';

export default function Home() {
  const { db, shop } = useStore(); const can = useCan();
  const [period, setPeriod] = useState<Period>('today');
  const [d, reload] = useLoad(() => stats(db, ...range(period)), [db, period]);
  const reports = can('billing.reports'), expenses = can('billing.expenses');
  return (
    <Page title={shop.name || 'BillMate'} subtitle="Dashboard" onRefresh={reload} large>
      <Segmented items={PERIODS} value={period} onChange={setPeriod} />
      <View style={{ height: 14 }} />
      <HeroCard label="Total sales" value={moneyMinor(d?.sales)}>
        <Row justify="space-between" style={{ marginTop: 14 }}>
          <Txt v="smallM" color="#fff">{d?.bills ?? 0} bills</Txt>
          <Txt v="smallM" color="#BDB9F5">Average {moneyMinor(d?.bills ? Math.round(d.sales / d.bills) : 0)}</Txt>
        </Row>
      </HeroCard>
      <View style={{ height: 14 }} />
      <Grid min={150}>
        <KpiTile icon="cash" tone="success" label="Cash" value={moneyMinor(d?.cash)} />
        <KpiTile icon="phone-portrait" tone="info" label="Online" value={moneyMinor(d?.online)} />
        {expenses ? <KpiTile icon="wallet" tone="warning" label="Expenses" value={moneyMinor(d?.expenses)} onPress={() => router.push('/expenses')} /> : null}
        {reports ? <KpiTile icon="trending-up" tone="violet" label="Profit" value={moneyMinor(d?.profit)} sub="After cost and expenses" /> : null}
      </Grid>
      <Row style={{ marginTop: 14 }}>
        <Button icon="add-circle" label="New bill" size="lg" onPress={() => router.push('/sell')} style={{ flex: 1 }} />
        {expenses ? <Button icon="wallet-outline" label="Expenses" size="lg" variant="outline" onPress={() => router.push('/expenses')} style={{ flex: 1 }} /> : null}
      </Row>
      <SectionHeader title="Top selling" />
      {d?.top.length ? (
        <ListCard>{d.top.map((t, i) => <ListRow key={t.name} last={i === d.top.length - 1} leading={<IconTile icon="flame" size={40} tone="warning" />} title={t.name} trailing={<Txt v="h3" num color={color.primary}>{t.qty}</Txt>} />)}</ListCard>
      ) : <Card><EmptyState icon="stats-chart-outline" title="No sales yet" text="Sales for this period appear here." /></Card>}
      <Soft center style={{ marginTop: 24 }}>{CREDIT}</Soft>
    </Page>
  );
}
