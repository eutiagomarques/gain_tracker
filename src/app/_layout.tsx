import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
  type ErrorBoundaryProps,
} from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';
import { KeyboardProvider } from 'react-native-keyboard-controller';

import { platform } from '@/core/composition-root';
import { Button, fontFamily, Screen, Text, useTheme } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';
import { PlatformContext } from '@/core/platform/platform-context';

const appStart = platform.telemetry.startTrace('app_start');

export default function RootLayout() {
  const { scheme, colors } = useTheme();
  const { t } = useTranslation();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;

  useEffect(() => {
    appStart.stop();
    platform.telemetry.track({ name: 'app_opened' });
  }, []);

  useEffect(() => {
    // Native window color, visible during transitions and while the keyboard opens.
    void SystemUI.setBackgroundColorAsync(colors.bg);
  }, [colors.bg]);

  return (
    <PlatformContext value={platform}>
      <ThemeProvider
        value={{
          ...base,
          colors: {
            primary: colors.brand,
            background: colors.bg,
            card: colors.surface,
            text: colors.ink,
            border: colors.line,
            notification: colors.brand,
          },
        }}
      >
        <KeyboardProvider>
          <Stack
            screenOptions={{
              headerShadowVisible: false,
              headerTitleStyle: { fontFamily, fontWeight: '600' },
              headerBackButtonDisplayMode: 'minimal',
            }}
          >
            {/* Screen readers announce this title on the back button of pushed screens. */}
            <Stack.Screen name="(tabs)" options={{ headerShown: false, title: t('common.back') }} />
            <Stack.Protected guard={__DEV__}>
              <Stack.Screen name="gallery" options={{ title: t('gallery.title') }} />
            </Stack.Protected>
          </Stack>
        </KeyboardProvider>
        <StatusBar style="auto" />
      </ThemeProvider>
    </PlatformContext>
  );
}

/** Replaces the whole layout when a screen throws, so it brings its own provider. */
export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  const { t } = useTranslation();

  useEffect(() => {
    platform.telemetry.recordError(error, { source: 'error_boundary' });
  }, [error]);

  return (
    <KeyboardProvider>
      <Screen title={t('error.title')}>
        <Text>{t('error.body')}</Text>
        <Button label={t('error.retry')} onPress={() => void retry()} />
      </Screen>
    </KeyboardProvider>
  );
}
