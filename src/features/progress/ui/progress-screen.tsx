import { EmptyState, Screen } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';

export function ProgressScreen() {
  const { t } = useTranslation();
  return (
    <Screen title={t('tabs.progress')}>
      <EmptyState title={t('progress.emptyTitle')} body={t('progress.emptyBody')} />
    </Screen>
  );
}
