import { EmptyState, Screen } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';

export function HistoryScreen() {
  const { t } = useTranslation();
  return (
    <Screen title={t('tabs.history')}>
      <EmptyState title={t('history.emptyTitle')} body={t('history.emptyBody')} />
    </Screen>
  );
}
