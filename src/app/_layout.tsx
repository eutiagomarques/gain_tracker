import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';
import { KeyboardProvider } from 'react-native-keyboard-controller';

import { fontFamily, useTheme } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';

export default function RootLayout() {
  const { scheme, colors } = useTheme();
  const { t } = useTranslation();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;

  useEffect(() => {
    // Cor da janela nativa, visível em transições e ao abrir o teclado.
    void SystemUI.setBackgroundColorAsync(colors.bg);
  }, [colors.bg]);

  return (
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
            headerShown: false,
            headerShadowVisible: false,
            headerTitleStyle: { fontFamily, fontWeight: '600' },
            headerBackButtonDisplayMode: 'minimal',
          }}
        >
          {/* O leitor de tela lê este título no botão de voltar das telas empilhadas. */}
          <Stack.Screen name="(tabs)" options={{ title: t('common.back') }} />
        </Stack>
      </KeyboardProvider>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
