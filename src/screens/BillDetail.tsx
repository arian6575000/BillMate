import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Button, Card, Divider, Loading, Page, Pill, Row, Soft, Txt, color } from '../design';
import { useStore } from '../ctx/Store';
import { useApp } from '../ctx/AppContext';
import { useCan } from '../license/LicenseGate';
import { useLoad } from '../lib/hooks';
import { getBill, setAttachment, voidBill } from '../db/repo';
import { dateTime } from '../lib/range';
import { getProfile, typeLabel } from '../business';
import { useLang } from '../lib/lang';
import { moneyMinor } from '../lib/format';
import { sharePdf, systemPrint, thermalPrint, whatsappBill } from '../lib/share';
import { removeProof } from '../lib/attachments';
import { ProofPicker } from '../ui/ProofPicker';

export default function BillDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { db, shop } = useStore(); const { toast, confirm } = useApp(); const can = useCan();
  const [busy, setBusy] = useState(''); const { lang } = useLang(); const prof = getProfile(shop.business);
  const [d, reload] = useLoad(() => getBill(db, id), [db, id]);
  if (!d) return <Loading />;
  const { bill, items } = d;

  const run = async (key: string, fn: () => Promise<unknown>) => {
    setBusy(key);
    try { await fn(); } catch (e: any) { toast(e?.message ?? 'Something went wrong', 'error'); } finally { setBusy(''); }
  };
  const attach = async (uri: string) => { if (bill.attachment) removeProof(bill.attachment); await setAttachment(db, bill.id, uri); await reload(); };
  const cancel = async () => {
    if (!(await confirm('Cancel this bill? It will no longer count in sales.', { danger: true, okLabel: 'Cancel bill' }))) return;
    await voidBill(db, bill.id); await reload();
  };
  const line = (l: string, r: string) => <Row justify="space-between"><Soft>{l}</Soft><Txt num>{r}</Txt></Row>;

  return (
    <Page title={`Bill #${bill.number}`} subtitle={typeLabel(prof, bill.order_type, lang)} back>
      <View style={{ gap: 14 }}>
        <Card style={{ gap: 8 }}>
          <Row justify="space-between"><Soft>{dateTime(bill.created_at)}</Soft>
            {bill.voided ? <Pill label="Cancelled" fg={color.danger} bg={color.dangerTint} /> : <Pill label={bill.method === 'cash' ? 'Cash' : 'Online'} fg={color.success} bg={color.successTint} icon="checkmark-circle" />}
          </Row>
          {bill.ref ? line(prof?.ref ? prof.ref[lang] : 'Reference', bill.ref) : null}
          {bill.customer_name || bill.customer_phone ? <Txt v="bodyM">{`${bill.customer_name} ${bill.customer_phone}`.trim()}</Txt> : null}
          <Divider />
          {items.map((i, n) => <Row key={n} justify="space-between"><Txt style={{ flex: 1 }}>{i.qty} x {i.name}</Txt><Txt num>{moneyMinor(i.qty * i.price)}</Txt></Row>)}
          <Divider />
          {line('Subtotal', moneyMinor(bill.subtotal))}
          {bill.discount ? line('Discount', `-${moneyMinor(bill.discount)}`) : null}
          {bill.tax ? line('Tax', moneyMinor(bill.tax)) : null}
          <Row justify="space-between"><Txt v="h2">Total</Txt><Txt v="h2" num color={color.primary}>{moneyMinor(bill.total)}</Txt></Row>
          {bill.method === 'cash' && bill.received > bill.total ? line('Change given', moneyMinor(bill.received - bill.total)) : null}
        </Card>
        {bill.method === 'online' ? <Card><ProofPicker uri={bill.attachment} onChange={attach} /></Card> : null}
        {can('billing.print') ? <>
          <Button size="lg" icon="print" label="Thermal print" loading={busy === 'thermal'} onPress={() => run('thermal', () => thermalPrint(shop, bill, items))} />
          <Row>
            <Button style={{ flex: 1 }} variant="success" icon="logo-whatsapp" label="WhatsApp" onPress={() => run('wa', () => whatsappBill(shop, bill, items))} />
            <Button style={{ flex: 1 }} variant="tonal" icon="document-text" label="PDF" loading={busy === 'pdf'} onPress={() => run('pdf', () => sharePdf(shop, bill, items))} />
          </Row>
          <Button variant="outline" icon="print-outline" label="Other printer" onPress={() => run('sys', () => systemPrint(shop, bill, items))} />
        </> : null}
        {!bill.voided ? <Button variant="danger" label="Cancel bill" onPress={cancel} /> : null}
      </View>
    </Page>
  );
}
