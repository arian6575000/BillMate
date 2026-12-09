import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../ctx/AppContext';
import { IconTile, Txt, color } from '../design';
import { CREDIT } from '../lib/brand';
import { biometricEnabled, biometricUnlock, checkPin, lockState, removePin } from '../lib/lock';

export function LockScreen({ onUnlock, onErase }: { onUnlock: () => void; onErase: () => Promise<void> }) {
  const { t, confirm } = useApp();
  const [pin, setPin] = useState('');
  const [fails, setFails] = useState(0);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [bio, setBio] = useState(false);
  const [wait, setWait] = useState(0);

  const tryBio = useCallback(async () => { if (await biometricUnlock(t('enterPin'))) onUnlock(); }, [t, onUnlock]);
  useEffect(() => {
    (async () => {
      const ls = await lockState(); setFails(ls.count); setWait(ls.waitSec);
      if (await biometricEnabled()) { setBio(true); if (!ls.waitSec) tryBio(); }
    })();
  }, [tryBio]);
  useEffect(() => { if (wait <= 0) return; const id = setInterval(() => setWait((w) => Math.max(0, w - 1)), 1000); return () => clearInterval(id); }, [wait > 0]);

  const press = async (k: string) => {
    if (busy || wait > 0) return;
    let next = pin;
    if (k === 'back') next = pin.slice(0, -1); else if (k === 'clear') next = ''; else if (pin.length < 4) next = pin + k;
    setPin(next); setMsg('');
    if (next.length === 4) {
      setBusy(true);
      const r = await checkPin(next);
      if (r.ok) { onUnlock(); return; }
      setFails(r.count); setWait(r.waitSec); setPin(''); setMsg(r.waitSec ? t('pinWait').replace('{n}', String(r.waitSec)) : t('wrongPin')); setBusy(false);
    }
  };
  const forgot = async () => {
    if (!(await confirm(t('forgotPinMsg'), { danger: true, okLabel: t('eraseEverything') }))) return;
    await onErase(); await removePin(); onUnlock();
  };
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0', 'back'];
  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: color.bg, zIndex: 100 }]}>
      <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <View style={{ width: '100%', maxWidth: 340, backgroundColor: '#fff', borderRadius: 28, padding: 24, alignItems: 'center' }}>
          <IconTile icon="lock-closed" size={56} />
          <Txt v="h2" style={{ marginTop: 12 }}>{t('enterPin')}</Txt>
          <View style={{ flexDirection: 'row', gap: 14, marginVertical: 18 }}>
            {[0, 1, 2, 3].map((i) => <View key={i} style={{ width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderColor: color.primary, backgroundColor: i < pin.length ? color.primary : 'transparent' }} />)}
          </View>
          <Txt v="small" color={color.danger} style={{ minHeight: 28 }}>{wait > 0 ? t('pinWait').replace('{n}', String(wait)) : msg}</Txt>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', width: 252, gap: 12, justifyContent: 'center' }}>
            {keys.map((k) => (
              <Pressable key={k} onPress={() => press(k)} style={({ pressed }) => [styles.key, pressed && { backgroundColor: 'rgba(15,118,110,0.18)' }]}>
                {k === 'back' ? <Ionicons name="backspace-outline" size={24} color={color.soft} /> : k === 'clear' ? <Txt v="h3" color={color.soft}>C</Txt> : <Txt v="h1">{k}</Txt>}
              </Pressable>
            ))}
          </View>
          {bio ? <Pressable onPress={tryBio} style={{ marginTop: 14, flexDirection: 'row', gap: 6, alignItems: 'center' }}><Ionicons name="finger-print" size={22} color={color.primary} /><Txt v="smallM" color={color.primary}>{t('useBiometric')}</Txt></Pressable> : null}
          {fails >= 5 ? <Pressable onPress={forgot} style={{ marginTop: 16 }}><Txt v="smallM" color={color.danger}>{t('forgotPin')}</Txt></Pressable> : null}
        </View>
        <Txt v="small" color={color.faint} style={{ marginTop: 16 }}>{CREDIT}</Txt>
      </SafeAreaView>
    </View>
  );
}
const styles = StyleSheet.create({ key: { width: 72, height: 56, borderRadius: 18, backgroundColor: 'rgba(15,118,110,0.08)', alignItems: 'center', justifyContent: 'center' } });
