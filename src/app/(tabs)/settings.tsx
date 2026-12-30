import { useRouter } from 'expo-router';

import { SettingsScreen } from '@/features/settings';

export default function SettingsRoute() {
  const router = useRouter();
  return <SettingsScreen onOpenGallery={__DEV__ ? () => router.push('/gallery') : undefined} />;
}
