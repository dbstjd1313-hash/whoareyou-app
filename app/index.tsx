import { View } from 'react-native';
import { Redirect } from 'expo-router';
import { useUserStore } from '../store/userStore';

export default function Index() {
  const { isOnboarded, _hasHydrated } = useUserStore();

  if (!_hasHydrated) return <View style={{ flex: 1 }} />;
  if (!isOnboarded) return <Redirect href="/onboarding" />;
  return <Redirect href="/(tabs)" />;
}
