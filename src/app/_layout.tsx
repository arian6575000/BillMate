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

SplashScreen.preventAutoHideAsync().catch(() => {});

function Gate() {
  const { erase } = useStore();
  const [locked, setLocked] = useState<boolean | null>(null);
  useEffect(() => { hasPin().then(setLocked); }, []);
  return (
    <>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: color.bg } }} />
      {locked ? <LockScreen onUnlock={() => setLocked(false)} onErase={async () => { await removePin(); await erase(); }} /> : null}
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold });
  useEffect(() => { if (fontsLoaded || fontError) SplashScreen.hideAsync().catch(() => {}); }, [fontsLoaded, fontError]);
  if (!fontsLoaded && !fontError) return null;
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
