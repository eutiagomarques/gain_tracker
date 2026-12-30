import { Redirect, Stack } from 'expo-router';

import { GalleryScreen } from '@/core/design-system/gallery';
import { useTranslation } from '@/core/i18n';

export default function GalleryRoute() {
  const { t } = useTranslation();
  if (!__DEV__) return <Redirect href="/" />;
  return (
    <>
      <Stack.Screen options={{ headerShown: true, title: t('gallery.title') }} />
      <GalleryScreen />
    </>
  );
}
