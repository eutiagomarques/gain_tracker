import {
  DarkTheme,
  DefaultTheme,
  SplashScreen,
  Stack,
  ThemeProvider,
  type ErrorBoundaryProps,
} from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { KeyboardProvider } from 'react-native-keyboard-controller';

import { platform, startServices, type AppServices } from '@/core/composition-root';
import { Button, fontFamily, Screen, Text, useTheme } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';
import { PlatformContext } from '@/core/platform/platform-context';
import { ExercisesContext } from '@/features/exercises';
import { RoutinesContext } from '@/features/routines';

// Stays up until the database is ready, so no screen appears without its data.
void SplashScreen.preventAutoHideAsync();

const appStart = platform.telemetry.startTrace('app_start');

export default function RootLayout() {
  const { scheme, colors } = useTheme();
  const { t } = useTranslation();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;

  const services = useServices();
  const ready = services !== null;

  useEffect(() => {
    if (!ready) return;
    void SplashScreen.hideAsync();
    appStart.stop();
    platform.telemetry.track({ name: 'app_opened' });
  }, [ready]);

  useEffect(() => {
    // Native window color, visible during transitions and while the keyboard opens.
    void SystemUI.setBackgroundColorAsync(colors.bg);
  }, [colors.bg]);

  if (!services) return null;

  // iOS draws content under a translucent header. A search box that does not scroll would be
  // hidden there, so those screens start below the header.
  const solidHeader = {
    headerTransparent: false,
    headerStyle: { backgroundColor: colors.bg },
  };

  return (
    <PlatformContext value={platform}>
      <ExercisesContext value={services.exercises}>
        <RoutinesContext value={services.routines}>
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
                  ...(Platform.OS === 'android' && solidHeader),
                }}
              >
                {/* Screen readers announce this title on the back button of pushed screens. */}
                <Stack.Screen
                  name="(tabs)"
                  options={{ headerShown: false, title: t('common.back') }}
                />
                <Stack.Screen
                  name="exercises/index"
                  options={{ title: t('exercises.title'), ...solidHeader }}
                />
                <Stack.Screen name="exercises/form" />
                <Stack.Screen name="routines/editor" />
                <Stack.Screen
                  name="routines/add-exercises"
                  options={{ title: t('routines.addExercises'), ...solidHeader }}
                />
                <Stack.Protected guard={__DEV__}>
                  <Stack.Screen name="gallery" options={{ title: t('gallery.title') }} />
                </Stack.Protected>
              </Stack>
            </KeyboardProvider>
            <StatusBar style="auto" />
          </ThemeProvider>
        </RoutinesContext>
      </ExercisesContext>
    </PlatformContext>
  );
}

/** Null while the database opens. A failure goes to the error boundary, which can try again. */
function useServices(): AppServices | null {
  const [services, setServices] = useState<AppServices | null>(null);
  const [failure, setFailure] = useState<{ error: unknown } | null>(null);

  useEffect(() => {
    startServices().then(setServices, (error: unknown) => setFailure({ error }));
  }, []);

  if (failure) throw failure.error;
  return services;
}

/** Replaces the whole layout when a screen throws, so it brings its own provider. */
export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  const { t } = useTranslation();

  useEffect(() => {
    void SplashScreen.hideAsync();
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
