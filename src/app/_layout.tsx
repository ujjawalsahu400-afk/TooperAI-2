import { ClerkProvider, ClerkLoaded } from '@clerk/clerk-expo';
import { Stack } from 'expo-router';
import { useColorScheme, View, Text } from 'react-native';
import { tokenCache } from '@/services/clerk';
import Constants from 'expo-constants';

import "../global.css";

const publishableKey = Constants.expoConfig?.extra?.clerkPublishableKey ?? '';

if (!publishableKey) {
  throw new Error(
    'Missing Publishable Key. Please set EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in your .env',
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  // If the key is a placeholder or missing, show a helpful setup screen instead of crashing Clerk
  const isKeyInvalid = !publishableKey || publishableKey === 'pk_test_placeholder';

  if (isKeyInvalid) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20, backgroundColor: '#F8F9FF' }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#6C3BFF', marginBottom: 10 }}>
          Setup Required
        </Text>
        <Text style={{ textAlign: 'center', color: '#6B7280', marginBottom: 20 }}>
          Please set a valid Clerk Publishable Key in your .env file to continue.
        </Text>
        <View style={{ backgroundColor: '#FFFFFF', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB' }}>
          <Text style={{ fontFamily: 'monospace', fontSize: 12 }}>
            EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
          </Text>
        </View>
      </View>
    );
  }

  return (
    <ClerkProvider tokenCache={tokenCache} publishableKey={publishableKey}>
      <ClerkLoaded>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
        </Stack>
      </ClerkLoaded>
    </ClerkProvider>
  );
}
