// Wrap the app: children render only with a valid license. useLicense() gives plan / features / days left.
import React, { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { AppState, Share, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';
import { useApp } from '../ctx/AppContext';
import { Button, Card, Field, IconTile, Loading, Page, Row, Segmented, Soft, Txt, color } from '../design';
import { setLang, useLang, type Lang } from '../lib/lang';
import { CREDIT } from '../lib/brand';
import { getDeviceId } from './deviceId';
import { activateLicense, CheckResult, checkSavedLicense, getTrialState, REASON_KEYS, refreshFromHub, startTrial } from './licenseClient';
import type { TrialState } from './trialCore';
import type { Payload } from './licenseCore';
import { FeatureKey, featureOn } from './permissions';

type Info = { payload: Payload; daysLeft: number | null; isTrial?: boolean; openActivation?: () => void };
const Ctx = createContext<Info | null>(null);
const trialPayload = (): Payload => ({ machine_id: '', client_name: 'Trial', plan_name: 'Free trial', max_users: 1, created_at: '', expiry_date: '', is_lifetime: false, features: {} });
export const useLicense = () => useContext(Ctx);
/** can('stock.manage') – license decides; keys the license does not mention use the schema default. */
export const useCan = () => { const i = useContext(Ctx); return (k: FeatureKey) => featureOn(i?.payload.features, k); };

export default function LicenseGate({ children }: { children: ReactNode }) {
  const { t, toast } = useApp(); const { lang } = useLang();
  const insets = useSafeAreaInsets();
  const [state, setState] = useState<'loading' | 'ok' | 'locked'>('loading');
  const [info, setInfo] = useState<Info | null>(null);
  const [deviceId, setDeviceId] = useState('');
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [trial, setTrial] = useState<TrialState>({ status: 'unused' });
  const [isTrial, setIsTrial] = useState(false);
  const [entering, setEntering] = useState(false); // demo user opened the activation screen to enter a bought license

  const apply = useCallback((r: CheckResult) => {
    if (r.ok) { setInfo({ payload: r.payload, daysLeft: r.daysLeft }); setIsTrial(false); setState('ok'); setError(''); }
    else { setState('locked'); setInfo(null); setError(r.reason === 'format' ? '' : t(REASON_KEYS[r.reason])); }
  }, [t]);
  const recheck = useCallback(async () => {
    const r = await checkSavedLicense();
    // No license saved -> the one-time 7-day trial may apply. A saved but invalid/expired license never falls back to the trial.
    if (!r.ok && r.reason === 'format') {
      const tr = await getTrialState().catch((): TrialState => ({ status: 'unused' }));
      setTrial(tr);
      if (tr.status === 'active') { setInfo({ payload: trialPayload(), daysLeft: tr.daysLeft }); setIsTrial(true); setState('ok'); setError(''); return; }
    }
    apply(r);
    // Server heartbeat + kill switch (silent, only for a real license). If the Hub changed the state, check again.
    if (r.ok) refreshFromHub().then((changed) => { if (changed) checkSavedLicense().then(apply); }).catch(() => {});
  }, [apply]);
  const beginTrial = async () => {
    setBusy(true);
    try { await startTrial(); await recheck(); } finally { setBusy(false); }
  };

  useEffect(() => {
    getDeviceId().then(setDeviceId).catch(() => {});
    recheck();
    const sub = AppState.addEventListener('change', (s) => { if (s === 'active') recheck(); });
    return () => sub.remove();
  }, [recheck]);

  const activate = async () => {
    if (!input.trim()) return;
    setBusy(true);
    try {
      const r = await activateLicense(input);
      if (r.ok) { toast(t('licActivated'), 'success'); setInput(''); setEntering(false); apply(r); }
      // a wrong key typed during a running demo must not end the demo
      else if (entering) setError(t(REASON_KEYS[r.reason]));
      else apply(r);
    } finally { setBusy(false); }
  };
  const paste = async () => { try { setInput((await Clipboard.getStringAsync()).trim()); } catch { /* ignore */ } };
  const copyId = async () => { try { await Clipboard.setStringAsync(deviceId); toast(t('copied'), 'success'); } catch { /* ignore */ } };

  if (state === 'loading') return <Loading />;

  if (state === 'ok' && info && !entering) {
    const warn = isTrial || (info.daysLeft !== null && info.daysLeft <= 3);
    const text = t(isTrial ? 'trialBanner' : 'licExpiring').replace('{n}', String(info.daysLeft));
    return (
      <Ctx.Provider value={{ ...info, isTrial, openActivation: () => { setError(''); setEntering(true); } }}>
        {warn ? <View style={{ backgroundColor: color.warningTint, paddingTop: insets.top + 6, paddingBottom: 6, paddingHorizontal: 12 }}><Txt v="smallM" center color="#8A5300">{text}</Txt></View> : null}
        {children}
      </Ctx.Provider>
    );
  }

  const problem = error || (trial.status === 'expired' ? t('trialExpired') : trial.status === 'clock' ? t('licClock') : '');
  return (
    <Page title={t('licTitle')} subtitle="BillMate" large>
      <View style={{ gap: 14 }}>
        <Segmented<Lang> items={[['en', 'English'], ['ur', 'اردو']]} value={lang} onChange={setLang} />
        <Row gap={12} style={{ marginBottom: 2 }}>
          <IconTile icon="receipt" size={52} />
          <View style={{ flex: 1 }}><Txt v="h2">Welcome to BillMate</Txt><Soft>Fast, simple billing for any shop or service.</Soft></View>
        </Row>
        {trial.status === 'unused' && !error && !entering ? (
          <Card tone="primary" style={{ gap: 10 }}>
            <Txt v="h3">Try it free</Txt>
            <Soft>{t('trialHint')}</Soft>
            <Button icon="time-outline" label={t('trialStart')} onPress={beginTrial} loading={busy} />
          </Card>
        ) : null}
        <Card style={{ gap: 10 }}>
          <Txt v="smallM" color={color.soft}>{t('licDeviceId')}</Txt>
          <Txt v="h2" color={color.primary} center selectable>{deviceId || '...'}</Txt>
          <Soft>{t('licHint')}</Soft>
          <Row>
            <Button variant="tonal" icon="copy-outline" label={t('licCopy')} onPress={copyId} disabled={!deviceId} style={{ flex: 1 }} />
            <Button variant="tonal" icon="share-outline" label={t('licShare')} onPress={() => Share.share({ message: deviceId })} disabled={!deviceId} style={{ flex: 1 }} />
          </Row>
        </Card>
        <Card style={{ gap: 12 }}>
          <Field label={t('licPaste')} value={input} onChangeText={setInput} multiline autoCapitalize="none" autoCorrect={false} placeholder="Paste your license key" />
          {problem ? <Txt v="smallM" color={color.danger}>{problem}</Txt> : null}
          <Row>
            <Button variant="outline" icon="clipboard-outline" label={t('licPasteBtn')} onPress={paste} style={{ flex: 1 }} />
            <Button icon="key" label={t('licActivate')} onPress={activate} loading={busy} disabled={!input.trim()} style={{ flex: 1 }} />
          </Row>
        </Card>
        {entering ? <Button variant="ghost" icon="arrow-back" label="Back to demo" onPress={() => { setEntering(false); setError(''); }} /> : null}
        <Soft center>{CREDIT}</Soft>
      </View>
    </Page>
  );
}
