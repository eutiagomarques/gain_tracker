import { type ErrorBoundaryProps, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { platform } from '@/core/composition-root';
import { Button, Screen, Text, useNavigationTheme } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';
import { PlatformContext } from '@/core/platform/platform-context';

const appStart = platform.telemetry.startTrace('app_start');

export default function RootLayout() {
  const { t } = useTranslation();
  const navigationTheme = useNavigationTheme();

  useEffect(() => {
    appStart.stop();
    platform.telemetry.track({ name: 'app_opened' });
  }, []);

  return (
    <PlatformContext value={platform}>
      <ThemeProvider value={navigationTheme}>
        <Stack
          screenOptions={{ headerShadowVisible: false, headerBackButtonDisplayMode: 'minimal' }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Protected guard={__DEV__}>
            <Stack.Screen name="dev/components" options={{ title: t('gallery.title') }} />
          </Stack.Protected>
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </PlatformContext>
  );
}

export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  const { t } = useTranslation();

  useEffect(() => {
    platform.telemetry.recordError(error, { source: 'error_boundary' });
  }, [error]);

  return (
    <Screen title={t('error.title')}>
      <Text>{t('error.description')}</Text>
      <Button label={t('error.retry')} onPress={() => void retry()} />
    </Screen>
  );
}
