import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { color, font, tap, type IconName } from '../../design';
import { useStore } from '../../ctx/Store';

const TABS: Record<string, [string, IconName, IconName]> = {
  index: ['Home', 'home-outline', 'home'],
  products: ['Products', 'cube-outline', 'cube'],
  sell: ['New bill', 'cart', 'cart'],
  history: ['History', 'receipt-outline', 'receipt'],
  settings: ['Settings', 'settings-outline', 'settings'],
};

function Bar({ state, navigation }: { state: any; navigation: any }) {
  const ins = useSafeAreaInsets();
  const count = useStore().cart.reduce((n, l) => n + l.qty, 0);
  return (
    <View style={{ flexDirection: 'row', backgroundColor: color.surface, borderTopWidth: 1, borderTopColor: color.line, paddingTop: 8, paddingBottom: Math.max(ins.bottom, 8) }}>
      {state.routes.map((r: { key: string; name: string }, i: number) => {
        const [label, off, on] = TABS[r.name] ?? [r.name, 'ellipse', 'ellipse'];
        const focused = state.index === i;
        const main = r.name === 'sell';
        return (
          <Pressable key={r.key} accessibilityRole="tab" accessibilityState={{ selected: focused }} onPress={() => { tap(); navigation.navigate(r.name); }} style={{ flex: 1, alignItems: 'center', gap: 3 }}>
            <View style={main
              ? { width: 56, height: 56, borderRadius: 28, marginTop: -28, backgroundColor: color.primary, alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: color.surface }
              : { height: 28, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={focused ? on : off} size={main ? 24 : 23} color={main ? '#fff' : focused ? color.primary : color.faint} />
              {main && count ? <View style={{ position: 'absolute', top: -4, right: -6, minWidth: 20, height: 20, borderRadius: 10, paddingHorizontal: 5, backgroundColor: color.accent, alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontFamily: font.bold, fontSize: 11, color: color.ink }}>{count}</Text></View> : null}
            </View>
            <Text style={{ fontFamily: focused ? font.bold : font.medium, fontSize: 11, color: focused ? color.primary : color.faint }}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(p) => <Bar {...(p as any)} />}>
      {Object.keys(TABS).map((n) => <Tabs.Screen key={n} name={n} />)}
    </Tabs>
  );
}
