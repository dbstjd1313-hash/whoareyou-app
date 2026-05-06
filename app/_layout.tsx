import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as WebBrowser from 'expo-web-browser';

export default function RootLayout() {
  useEffect(() => {
    WebBrowser.warmUpAsync();
    return () => { WebBrowser.coolDownAsync(); };
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="personal-color/index" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="personal-color/scan" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="personal-color/result" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="body-type/index" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="body-type/scan" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="body-type/result" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="community/create" options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="community/[id]" options={{ animation: 'slide_from_right' }} />
      </Stack>
    </GestureHandlerRootView>
  );
}
