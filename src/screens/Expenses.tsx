import React, { useState } from 'react';
import { View } from 'react-native';
import { Button, Card, EmptyState, Field, IconButton, IconTile, ListCard, ListRow, Page, Row, Segmented, Soft, Txt, color } from '../design';
import { useStore } from '../ctx/Store';
import { useApp } from '../ctx/AppContext';
import { useCan } from '../license/LicenseGate';
import { useLoad } from '../lib/hooks';
import { addExpense, deleteExpense, listExpenses } from '../db/repo';
import { dateTime, PERIODS, range, type Period } from '../lib/range';
import { moneyMinor, parseMinor } from '../lib/format';

export default function Expenses() {
  const { db } = useStore(); const { toast, confirm } = useApp(); const can = useCan();
  const [period, setPeriod] = useState<Period>('today'); const [title, setTitle] = useState(''); const [amount, setAmount] = useState('');
  const [d, reload] = useLoad(() => listExpenses(db, ...range(period)), [db, period]);
  const list = d ?? [];
  const save = async () => {
    const n = parseMinor(amount);
    if (!n) { toast('Enter a valid amount', 'error'); return; }
    await addExpense(db, title, n); setTitle(''); setAmount(''); await reload();
  };
  const remove = async (id: string) => { if (await confirm('Delete this expense?', { danger: true, okLabel: 'Delete' })) { await deleteExpense(db, id); await reload(); } };
  return (
    <Page title="Expenses" subtitle="Money out" back onRefresh={reload}>
      {can('billing.expenses') ? (
        <Card style={{ gap: 12 }}>
          <Field label="What was it for?" value={title} onChangeText={setTitle} placeholder="e.g. Chicken, gas, salary" />
          <Field label="Amount" prefix="Rs" value={amount} onChangeText={setAmount} keyboardType="decimal-pad" />
          <Button icon="add" label="Add expense" onPress={save} disabled={!title.trim() || !amount.trim()} />
        </Card>
      ) : <Card><Soft>Expenses are not included in this license.</Soft></Card>}
      <View style={{ height: 14 }} />
      <Segmented items={PERIODS} value={period} onChange={setPeriod} />
      <Row justify="space-between" style={{ marginVertical: 12 }}><Soft>{list.length} entries</Soft><Txt v="h3" num color={color.danger}>{moneyMinor(list.reduce((n, e) => n + e.amount, 0))}</Txt></Row>
      {list.length ? (
        <ListCard>{list.map((e, i) => <ListRow key={e.id} last={i === list.length - 1} leading={<IconTile icon="wallet" size={42} tone="warning" />} title={e.title} sub={dateTime(e.created_at)}
          trailing={<Row gap={4}><Txt v="bodyM" num>{moneyMinor(e.amount)}</Txt><IconButton icon="trash-outline" size={34} tint={color.danger} label="Delete" onPress={() => remove(e.id)} /></Row>} />)}</ListCard>
      ) : <Card><EmptyState icon="wallet-outline" title="No expenses" /></Card>}
    </Page>
  );
}
