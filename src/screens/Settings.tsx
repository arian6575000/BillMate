import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Button, Card, Field, ListCard, ListRow, IconTile, Page, Row, SectionHeader, Segmented, Sheet, Soft, Switch, Txt } from '../design';
import { useStore } from '../ctx/Store';
import { useApp } from '../ctx/AppContext';
import { useLicense } from '../license/LicenseGate';
import { usePinPrompt } from '../ui/PinPrompt';
import { biometricAvailable, biometricEnabled, hasPin, removePin, setBiometric, setPin, verifyPin } from '../lib/lock';
import * as BtPrinter from '../../modules/bt-printer/src';
import { CREDIT } from '../lib/brand';

export default function Settings() {
  const { shop, setShop, erase } = useStore(); const { toast, confirm } = useApp(); const lic = useLicense();
  const [prompt, ask] = usePinPrompt();
  const [form, setForm] = useState({ ...shop, tax: shop.taxBps ? String(shop.taxBps / 100) : '' });
  const [printers, setPrinters] = useState<BtPrinter.Printer[] | null>(null);
  const [pin, setHas] = useState(false); const [bio, setBio] = useState(false); const [bioOk, setBioOk] = useState(false);
  const refresh = async () => { setHas(await hasPin()); setBio(await biometricEnabled()); setBioOk(await biometricAvailable()); };
  useEffect(() => { void refresh(); }, []);

  const save = async () => {
    const tax = form.tax.trim() ? Number(form.tax) : 0;
    if (!Number.isFinite(tax) || tax < 0 || tax > 100) { toast('Tax must be between 0 and 100', 'error'); return; }
    await setShop({ ...shop, name: form.name.trim(), address: form.address.trim(), phone: form.phone.trim(), footer: form.footer.trim(), taxBps: Math.round(tax * 100) });
    toast('Saved', 'success');
  };
  const findPrinters = async () => {
    try { setPrinters(await BtPrinter.paired()); } catch (e: any) { toast(e?.message ?? 'Bluetooth is not available', 'error'); }
  };
  const choose = async (p: BtPrinter.Printer) => { await setShop({ ...shop, printerAddress: p.address, printerName: p.name }); setPrinters(null); };
  const enablePin = async () => {
    const a = await ask('Choose a 4-digit PIN'); if (!a) return;
    const b = await ask('Repeat the PIN'); if (a !== b) { toast('PINs do not match', 'error'); return; }
    await setPin(a); toast('PIN enabled', 'success'); await refresh();
  };
  const disablePin = async () => {
    const p = await ask('Enter your PIN to turn it off'); if (!p) return;
    if (!(await verifyPin(p))) { toast('Wrong PIN', 'error'); return; }
    await removePin(); toast('PIN removed', 'success'); await refresh();
  };
  const wipe = async () => {
    if (await confirm('This permanently deletes all products, bills, expenses and attachments on this device.', { danger: true, okLabel: 'Erase everything' })) await erase();
  };

  return (
    <Page title="Settings" subtitle="Shop">
      <Card style={{ gap: 12 }}>
        <Field label="Shop name" value={form.name} onChangeText={(name) => setForm({ ...form, name })} />
        <Field label="Address" value={form.address} onChangeText={(address) => setForm({ ...form, address })} />
        <Field label="Phone" value={form.phone} onChangeText={(phone) => setForm({ ...form, phone })} keyboardType="phone-pad" />
        <Field label="Tax %" value={form.tax} onChangeText={(tax) => setForm({ ...form, tax })} keyboardType="decimal-pad" />
        <Field label="Bill footer" value={form.footer} onChangeText={(footer) => setForm({ ...form, footer })} />
        <Button label="Save" icon="checkmark" onPress={save} />
      </Card>
      <SectionHeader title="Printer" />
      <Card style={{ gap: 10 }}>
        <Txt v="bodyM">{shop.printerName || 'No thermal printer selected'}</Txt>
        <Soft>Pair the printer in Android Bluetooth settings first, then choose it here.</Soft>
        <Segmented items={[['58', '58 mm paper'], ['80', '80 mm paper']]} value={shop.paper} onChange={(paper) => setShop({ ...shop, paper })} />
        <Button variant="tonal" icon="bluetooth" label="Choose printer" onPress={findPrinters} />
      </Card>
      <SectionHeader title="Security" />
      <Card style={{ gap: 8 }}>
        <Soft>{pin ? 'A PIN protects this app when it opens.' : 'Protect the app with a 4-digit PIN.'}</Soft>
        {pin ? <Button label="Turn off PIN" variant="outline" onPress={disablePin} /> : <Button label="Set PIN" icon="lock-closed" onPress={enablePin} />}
        {pin && bioOk ? <Switch label="Unlock with fingerprint / face" value={bio} onChange={async (v) => { await setBiometric(v); await refresh(); }} /> : null}
      </Card>
      <SectionHeader title="License" />
      <Card style={{ gap: 8 }}>
        <Row justify="space-between"><Soft>Plan</Soft><Txt v="bodyM">{lic?.payload.plan_name ?? '-'}</Txt></Row>
        <Row justify="space-between"><Soft>Licensed to</Soft><Txt v="bodyM">{lic?.payload.client_name ?? '-'}</Txt></Row>
        <Row justify="space-between"><Soft>Days left</Soft><Txt v="bodyM">{lic?.daysLeft ?? 'Lifetime'}</Txt></Row>
        {lic?.isTrial ? <Button icon="key" label="Enter license key" onPress={lic.openActivation} /> : null}
      </Card>
      <SectionHeader title="Danger zone" />
      <Button label="Erase all data" variant="danger" onPress={wipe} />
      <View style={{ height: 24 }} />
      <Soft center>{CREDIT}</Soft>
      {prompt}
      <Sheet visible={!!printers} onClose={() => setPrinters(null)} title="Paired devices" scroll>
        {printers?.length ? <ListCard>{printers.map((p, i) => <ListRow key={p.address} last={i === printers.length - 1} leading={<IconTile icon="print" size={40} />} title={p.name} sub={p.address} onPress={() => choose(p)} />)}</ListCard> : <Soft>No paired Bluetooth devices found.</Soft>}
      </Sheet>
    </Page>
  );
}
