import { EmptyState, Screen } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';

export default function WorkoutRoute() {
  const { t } = useTranslation();
  return (
    <Screen title={t('tabs.workout')}>
      <EmptyState title={t('workout.empty.title')} description={t('workout.empty.description')} />
    </Screen>
  );
}
