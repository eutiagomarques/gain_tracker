import { EmptyState, Screen } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';

export function WorkoutScreen() {
  const { t } = useTranslation();
  return (
    <Screen title={t('tabs.workout')}>
      <EmptyState title={t('workout.emptyTitle')} body={t('workout.emptyBody')} />
    </Screen>
  );
}
