import { EmptyState, Screen } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';

export default function HistoryRoute() {
  const { t } = useTranslation();
  return (
    <Screen title={t('tabs.history')}>
      <EmptyState title={t('history.empty.title')} description={t('history.empty.description')} />
    </Screen>
  );
}
