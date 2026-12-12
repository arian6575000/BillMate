import React, { useEffect, useState } from 'react';
import { Stack, SplashScreen } from 'expo-router';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold } from '@expo-google-fonts/inter';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from '../ctx/AppContext';
import { StoreProvider, useStore } from '../ctx/Store';
import LicenseGate from '../license/LicenseGate';
import { LockScreen } from '../ui/LockScreen';
import { hasPin, removePin } from '../lib/lock';
import { color } from '../design';
import Setup from '../ui/Setup';
import { loadLang, URDU_FONT } from '../lib/lang';

SplashScreen.preventAutoHideAsync().catch(() => {});

function Gate() {
  const { erase, shop } = useStore();
  const [locked, setLocked] = useState<boolean | null>(null);
  useEffect(() => { hasPin().then(setLocked); }, []);
  return (
    <>
      {shop.business ? <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: color.bg } }} /> : <Setup />}
      {locked ? <LockScreen onUnlock={() => setLocked(false)} onErase={async () => { await removePin(); await erase(); }} /> : null}
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold, [URDU_FONT]: require('../../assets/fonts/AlviNastaleeq.ttf') });
  const [langReady, setLangReady] = useState(false);
  useEffect(() => { loadLang().finally(() => setLangReady(true)); }, []);
  useEffect(() => { if ((fontsLoaded || fontError) && langReady) SplashScreen.hideAsync().catch(() => {}); }, [fontsLoaded, fontError, langReady]);
  if ((!fontsLoaded && !fontError) || !langReady) return null;
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppProvider>
          <StatusBar style="dark" />
          <LicenseGate>
            <StoreProvider>
              <Gate />
            </StoreProvider>
          </LicenseGate>
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
