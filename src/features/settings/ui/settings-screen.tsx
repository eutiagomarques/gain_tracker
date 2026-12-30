import Constants from 'expo-constants';

import { Button, Card, Screen, Text } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';

export interface SettingsScreenProps {
  /** Presente só em desenvolvimento. */
  onOpenGallery?: (() => void) | undefined;
}

export function SettingsScreen({ onOpenGallery }: SettingsScreenProps) {
  const { t } = useTranslation();
  const version = Constants.expoConfig?.version;

  return (
    <Screen title={t('tabs.settings')}>
      <Card>
        <Text variant="heading">{t('settings.about')}</Text>
        {version !== undefined && (
          <Text color="ink-muted">{t('settings.version', { version })}</Text>
        )}
      </Card>
      {onOpenGallery && (
        <Card>
          <Text variant="heading">{t('settings.developer')}</Text>
          <Button variant="secondary" label={t('settings.openGallery')} onPress={onOpenGallery} />
        </Card>
      )}
    </Screen>
  );
}
