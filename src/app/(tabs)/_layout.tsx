import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Tabs } from 'expo-router';
import type { BottomTabBarProps } from 'expo-router/build/layouts/Tabs';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { color, font, grad, shadow, tap, type IconName } from '../../design';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStore } from '../../ctx/Store';
import { tr, URDU_FONT, useLang } from '../../lib/lang';

const TABS: Record<string, [string, IconName, IconName]> = {
  index: ['Home', 'grid-outline', 'grid'],
  products: ['Products', 'cube-outline', 'cube'],
  sell: ['New bill', 'add', 'add'],
  history: ['History', 'receipt-outline', 'receipt'],
  settings: ['Settings', 'settings-outline', 'settings'],
};

/** Floating tab bar. In this Expo Router version the bar gets `navigateToTab`, not a `navigation` object. */
function Bar({ state, navigateToTab }: BottomTabBarProps) {
  const ins = useSafeAreaInsets(); const { ur } = useLang();
  const count = useStore().cart.reduce((n, l) => n + l.qty, 0);
  return (
    <View style={{ backgroundColor: color.bg, paddingHorizontal: 12, paddingTop: 6, paddingBottom: Math.max(ins.bottom, 10) }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: color.surface, borderRadius: 30, paddingVertical: 8, paddingHorizontal: 6, borderWidth: 1, borderColor: color.line, ...shadow.md }}>
        {state.routes.map((r, i) => {
          const [label, off, on] = TABS[r.name] ?? [r.name, 'ellipse-outline', 'ellipse'];
          const focused = state.index === i;
          const main = r.name === 'sell';
          return (
            <Pressable key={r.key} accessibilityRole="tab" accessibilityLabel={label} accessibilityState={{ selected: focused }}
              onPress={() => { tap(); navigateToTab(r.key); }} style={{ flex: 1, alignItems: 'center', gap: 2 }}>
              {main ? (
                <View style={{ width: 54, height: 54, borderRadius: 27, marginTop: -26, alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: color.surface, ...shadow.md }}>
                  <LinearGradient colors={grad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: 27 }} />
                  <Ionicons name={on} size={28} color="#fff" />
                  {count ? <View style={{ position: 'absolute', top: -6, right: -6, minWidth: 22, height: 22, borderRadius: 11, paddingHorizontal: 5, backgroundColor: color.accent, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: color.surface }}><Text style={{ fontFamily: font.bold, fontSize: 11, color: color.ink }}>{count}</Text></View> : null}
                </View>
              ) : (
                <View style={{ width: 52, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: focused ? color.primaryTint : 'transparent' }}>
                  <Ionicons name={focused ? on : off} size={21} color={focused ? color.primary : color.faint} />
                </View>
              )}
              <Text style={{ fontFamily: ur ? URDU_FONT : focused ? font.bold : font.medium, fontSize: 11, lineHeight: ur ? 22 : undefined, color: focused || main ? color.primary : color.faint }}>{tr(label)}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(p) => <Bar {...p} />}>
      {Object.keys(TABS).map((n) => <Tabs.Screen key={n} name={n} />)}
    </Tabs>
  );
}
