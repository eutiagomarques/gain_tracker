import { EmptyState, Screen } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';

export default function ProgressRoute() {
  const { t } = useTranslation();
  return (
    <Screen title={t('tabs.progress')}>
      <EmptyState title={t('progress.empty.title')} description={t('progress.empty.description')} />
    </Screen>
  );
}
