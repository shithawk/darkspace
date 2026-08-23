import { color } from '@/design/theme';
import { StoreProvider, useStore } from '@/store/StoreProvider';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { type ReactNode, useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

function Gate({ children }: { children: ReactNode }) {
  const { ready, profile } = useStore();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    const atThreshold = segments[0] === 'threshold';
    if (!profile && !atThreshold) {
      router.replace('/threshold');
    } else if (profile && atThreshold) {
      router.replace('/');
    }
  }, [ready, profile, segments, router]);

  if (!ready) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: color.void,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator color={color.ember} />
      </View>
    );
  }

  return children;
}

export default function RootLayout() {
  return (
    <StoreProvider>
      <StatusBar style="light" />
      <Gate>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: color.void },
            animation: 'fade',
          }}
        />
      </Gate>
    </StoreProvider>
  );
}
