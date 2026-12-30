import { Button, Card, Screen, Text } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';
import { useSession } from '@/core/platform/platform-context';

interface SettingsScreenProps {
  version: string;
  /** Present only in development builds. */
  onOpenGallery?: (() => void) | undefined;
}

export function SettingsScreen({ version, onOpenGallery }: SettingsScreenProps) {
  const { t } = useTranslation();
  const session = useSession();

  return (
    <Screen title={t('tabs.settings')}>
      {session?.kind === 'local' ? (
        <Card>
          <Text variant="heading">{t('settings.profile.title')}</Text>
          <Text color="inkMuted">{t('settings.profile.description')}</Text>
        </Card>
      ) : null}
      {onOpenGallery ? (
        <Button
          variant="secondary"
          label={t('settings.componentGallery')}
          onPress={onOpenGallery}
        />
      ) : null}
      <Text variant="caption" color="inkMuted" tabular>
        {t('settings.version', { version })}
      </Text>
    </Screen>
  );
}
