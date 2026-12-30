import Constants from 'expo-constants';
import { useRouter } from 'expo-router';

import { SettingsScreen } from '@/features/settings';

export default function SettingsRoute() {
  const router = useRouter();
  return (
    <SettingsScreen
      version={Constants.expoConfig?.version ?? ''}
      onOpenGallery={__DEV__ ? () => router.push('/dev/components') : undefined}
    />
  );
}
