// First run: pick the language and the kind of business. BillMate then uses that business's words, bill options and sample items.
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Button, Card, Field, Grid, IconTile, Page, Segmented, Soft, Switch, Txt, color, radius, shadow, tap, type IconName } from '../design';
import { useStore } from '../ctx/Store';
import { PROFILES, getProfile } from '../business';
import { seedCatalogue } from '../db/repo';
import { setLang, useLang, type Lang } from '../lib/lang';

export default function Setup() {
  const { db, shop, setShop } = useStore(); const { lang } = useLang();
  const [name, setName] = useState(shop.name); const [pick, setPick] = useState(''); const [sample, setSample] = useState(true); const [busy, setBusy] = useState(false);
  const p = getProfile(pick);
  const finish = async () => {
    if (!p) return;
    setBusy(true);
    try {
      const i = lang === 'ur' ? 1 : 0;
      if (sample) await seedCatalogue(db, p.cats.map((c) => ({ name: lang === 'ur' ? c.ur : c.en, icon: c.icon, items: c.items.map((x) => ({ name: x[i], price: x[2] * 100 })) })));
      await setShop({ ...shop, name: name.trim(), business: p.id });
    } finally { setBusy(false); }
  };
  return (
    <Page title="Set up your shop" subtitle="Setup" large>
      <View style={{ gap: 14 }}>
        <Segmented<Lang> items={[['en', 'English'], ['ur', 'اردو']]} value={lang} onChange={setLang} />
        <Soft>BillMate adjusts its words, bill options and sample items to your business.</Soft>
        <Field label="Shop name (optional)" value={name} onChangeText={setName} />
        <Txt v="h3">What kind of business is it?</Txt>
        <Grid min={150} gap={10}>{PROFILES.map((b) => {
          const on = pick === b.id;
          return (
            <Pressable key={b.id} accessibilityLabel={b.name.en} onPress={() => { tap(); setPick(b.id); }} style={({ pressed }) => ({ backgroundColor: on ? color.primaryTint : color.surface, borderRadius: radius.lg, borderWidth: on ? 2 : 1, borderColor: on ? color.primary : color.line, padding: 12, gap: 8, ...shadow.sm, transform: [{ scale: pressed ? 0.98 : 1 }] })}>
              <IconTile icon={b.icon as IconName} size={40} tone={on ? 'primary' : 'info'} />
              <Txt v="bodyM" lines={2} style={{ minHeight: 42 }}>{b.name[lang]}</Txt>
              <Soft lines={2}>{b.about[lang]}</Soft>
            </Pressable>
          );
        })}</Grid>
        {p && p.cats.length ? <Card><Switch label="Add sample items" sub="Sample items are only a starting point. Change names and prices any time." value={sample} onChange={setSample} /></Card> : null}
        <Button size="lg" icon="arrow-forward" label="Continue" onPress={finish} disabled={!p} loading={busy} />
        {!p ? <Soft center>Pick a business type to continue</Soft> : null}
      </View>
    </Page>
  );
}
