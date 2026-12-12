import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Button, Card, EditRow, ListCard, ListRow, IconTile, Page, Pill, Row, SectionHeader, Segmented, Sheet, Soft, Switch, Txt, color } from '../design';
import { useStore } from '../ctx/Store';
import { useApp } from '../ctx/AppContext';
import { useLicense } from '../license/LicenseGate';
import { usePinPrompt } from '../ui/PinPrompt';
import { biometricAvailable, biometricEnabled, hasPin, removePin, setBiometric, setPin, verifyPin } from '../lib/lock';
import * as BtPrinter from '../../modules/bt-printer/src';
import { CREDIT } from '../lib/brand';
import { PROFILES, getProfile } from '../business';
import { setLang, useLang, type Lang } from '../lib/lang';

export default function Settings() {
  const { shop, setShop, erase } = useStore(); const { toast, confirm } = useApp(); const lic = useLicense();
  const [prompt, ask] = usePinPrompt(); const { lang } = useLang(); const [pickBiz, setPickBiz] = useState(false); const prof = getProfile(shop.business);
  const [printers, setPrinters] = useState<BtPrinter.Printer[] | null>(null);
  const [pin, setHas] = useState(false); const [bio, setBio] = useState(false); const [bioOk, setBioOk] = useState(false);
  const refresh = async () => { setHas(await hasPin()); setBio(await biometricEnabled()); setBioOk(await biometricAvailable()); };
  useEffect(() => { void refresh(); }, []);

  const patch = async (p: Partial<typeof shop>) => { await setShop({ ...shop, ...p }); toast('Saved', 'success'); };
  const saveTax = async (v: string) => {
    const tax = v ? Number(v) : 0;
    if (!Number.isFinite(tax) || tax < 0 || tax > 100) { toast('Tax must be between 0 and 100', 'error'); return false; }
    await patch({ taxBps: Math.round(tax * 100) });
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
      <Row gap={14} style={{ marginBottom: 14 }}>
        <IconTile icon="storefront" size={56} />
        <View style={{ flex: 1 }}><Txt v="h2" lines={1}>{shop.name || 'Your shop'}</Txt><Soft lines={1}>{shop.phone || 'Tap a row below to edit it'}</Soft></View>
      </Row>
      <ListCard>
        <EditRow icon="storefront-outline" label="Shop name" value={shop.name} placeholder="Add shop name" onSave={(v) => patch({ name: v })} />
        <EditRow icon="location-outline" label="Address" value={shop.address} placeholder="Add address" onSave={(v) => patch({ address: v })} />
        <EditRow icon="call-outline" label="Phone" value={shop.phone} placeholder="Add phone" keyboardType="phone-pad" onSave={(v) => patch({ phone: v })} />
        <EditRow icon="pricetag-outline" label="Tax" value={shop.taxBps ? String(shop.taxBps / 100) : ''} placeholder="No tax" suffix="%" keyboardType="decimal-pad" onSave={saveTax} />
        <EditRow icon="document-text-outline" label="Bill footer" value={shop.footer} placeholder="Thank you message" last onSave={(v) => patch({ footer: v })} />
      </ListCard>
      <SectionHeader title="Language" />
      <Segmented<Lang> items={[['en', 'English'], ['ur', 'اردو']]} value={lang} onChange={setLang} />
      <SectionHeader title="Business type" />
      <ListCard><ListRow leading={<IconTile icon={(prof?.icon ?? 'storefront') as any} size={40} />} title={prof ? prof.name[lang] : '-'} sub={prof ? prof.about[lang] : undefined} chevron last onPress={() => setPickBiz(true)} /></ListCard>
      <SectionHeader title="Printer" />
      <Card style={{ gap: 12 }}>
        <Row gap={12}>
          <IconTile icon="print" size={40} tone={shop.printerName ? 'success' : 'primary'} />
          <View style={{ flex: 1 }}><Txt v="bodyM" lines={1}>{shop.printerName || 'No thermal printer selected'}</Txt><Soft>Pair it in Android Bluetooth settings first.</Soft></View>
          <Button size="sm" variant="tonal" icon="bluetooth" label={shop.printerName ? 'Change' : 'Choose'} onPress={findPrinters} />
        </Row>
        <Segmented items={[['58', '58 mm paper'], ['80', '80 mm paper']]} value={shop.paper} onChange={(paper) => setShop({ ...shop, paper })} />
      </Card>
      <SectionHeader title="Security" />
      <Card style={{ gap: 4 }}>
        <Switch label="App PIN" sub={pin ? 'Asked every time the app opens' : 'Protect the app with a 4-digit PIN'} value={pin} onChange={(v) => (v ? enablePin() : disablePin())} />
        {pin && bioOk ? <Switch label="Fingerprint / face unlock" value={bio} onChange={async (v) => { await setBiometric(v); await refresh(); }} /> : null}
      </Card>
      <SectionHeader title="License" />
      <Card style={{ gap: 10 }}>
        <Row justify="space-between"><Txt v="h3">{lic?.payload.plan_name ?? '-'}</Txt>{lic?.isTrial ? <Pill label="Free demo" fg={color.warning} bg={color.warningTint} icon="time" /> : <Pill label="Active" fg={color.success} bg={color.successTint} icon="checkmark-circle" />}</Row>
        <Row justify="space-between"><Soft>Licensed to</Soft><Txt v="bodyM">{lic?.payload.client_name ?? '-'}</Txt></Row>
        <Row justify="space-between"><Soft>Days left</Soft><Txt v="bodyM">{lic?.daysLeft ?? 'Lifetime'}</Txt></Row>
        {lic?.isTrial ? <Button icon="key" label="Enter license key" onPress={lic.openActivation} /> : null}
      </Card>
      <SectionHeader title="Danger zone" />
      <Button label="Erase all data" variant="danger" onPress={wipe} />
      <View style={{ height: 24 }} />
      <Soft center>{CREDIT}</Soft>
      {prompt}
      <Sheet visible={pickBiz} onClose={() => setPickBiz(false)} title="Change business type" scroll>
        <ListCard>{PROFILES.map((b, i) => <ListRow key={b.id} last={i === PROFILES.length - 1} leading={<IconTile icon={b.icon as any} size={40} tone={b.id === shop.business ? 'success' : 'primary'} />} title={b.name[lang]} sub={b.about[lang]}
          trailing={b.id === shop.business ? <Pill label="Active" fg={color.success} bg={color.successTint} icon="checkmark-circle" /> : undefined}
          onPress={async () => { await setShop({ ...shop, business: b.id }); setPickBiz(false); toast('Business type changed', 'success'); }} />)}</ListCard>
      </Sheet>
      <Sheet visible={!!printers} onClose={() => setPrinters(null)} title="Paired devices" scroll>
        {printers?.length ? <ListCard>{printers.map((p, i) => <ListRow key={p.address} last={i === printers.length - 1} leading={<IconTile icon="print" size={40} />} title={p.name} sub={p.address} onPress={() => choose(p)} />)}</ListCard> : <Soft>No paired Bluetooth devices found.</Soft>}
      </Sheet>
    </Page>
  );
}
