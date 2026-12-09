import React, { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Card, EmptyState, IconTile, ListCard, ListRow, Page, Pill, Row, SearchBar, Segmented, Soft, Txt, color } from '../design';
import { useStore } from '../ctx/Store';
import { useLoad } from '../lib/hooks';
import { listBills } from '../db/repo';
import { dateTime, PERIODS, range, type Period } from '../lib/range';
import { moneyMinor } from '../lib/format';

export default function History() {
  const { db } = useStore();
  const [period, setPeriod] = useState<Period>('today'); const [q, setQ] = useState('');
  const [d, reload] = useLoad(() => listBills(db, ...range(period)), [db, period]);
  const s = q.trim().toLowerCase();
  const bills = (d ?? []).filter((b) => !s || `${b.number} ${b.customer_name} ${b.customer_phone}`.toLowerCase().includes(s));
  const total = bills.reduce((n, b) => n + (b.voided ? 0 : b.total), 0);
  return (
    <Page title="History" subtitle="Bills" onRefresh={reload}>
      <Segmented items={PERIODS} value={period} onChange={setPeriod} />
      <View style={{ height: 12 }} />
      <SearchBar value={q} onChangeText={setQ} placeholder="Bill number, customer or phone" />
      <Row justify="space-between" style={{ marginVertical: 12 }}><Soft>{bills.length} bills</Soft><Txt v="h3" num>{moneyMinor(total)}</Txt></Row>
      {bills.length ? (
        <ListCard>{bills.map((b, i) => (
          <ListRow key={b.id} last={i === bills.length - 1}
            leading={<IconTile icon={b.voided ? 'close-circle' : b.method === 'cash' ? 'cash' : 'phone-portrait'} size={42} tone={b.voided ? 'danger' : b.method === 'cash' ? 'success' : 'info'} />}
            title={`#${b.number}${b.customer_name ? ` · ${b.customer_name}` : ''}`} sub={`${dateTime(b.created_at)}${b.attachment ? ' · Attachment' : ''}`}
            trailing={<View style={{ alignItems: 'flex-end', gap: 4 }}><Txt v="bodyM" num color={b.voided ? color.faint : color.ink}>{moneyMinor(b.total)}</Txt>{b.voided ? <Pill label="Cancelled" fg={color.danger} bg={color.dangerTint} /> : null}</View>}
            onPress={() => router.push({ pathname: '/bill/[id]', params: { id: b.id } })} />
        ))}</ListCard>
      ) : <Card><EmptyState icon="receipt-outline" title="No bills" text="Saved bills for this period appear here." /></Card>}
    </Page>
  );
}
