import { NativeTabs } from 'expo-router/native-tabs';

import historyIcon from '@/assets/images/tabs/history.png';
import progressIcon from '@/assets/images/tabs/progress.png';
import settingsIcon from '@/assets/images/tabs/settings.png';
import workoutIcon from '@/assets/images/tabs/workout.png';
import { fontFamily, typography, useTheme } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';

export default function TabsLayout() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { fontSize, fontWeight } = typography.label;

  return (
    <NativeTabs
      backgroundColor={colors.surface}
      indicatorColor={colors['brand-soft']}
      iconColor={{ default: colors['ink-muted'], selected: colors.brand }}
      labelStyle={{
        default: { fontFamily, fontSize, fontWeight, color: colors['ink-muted'] },
        selected: { fontFamily, fontSize, fontWeight, color: colors.brand },
      }}
      labelVisibilityMode="labeled"
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Icon src={workoutIcon} />
        <NativeTabs.Trigger.Label>{t('tabs.workout')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="history">
        <NativeTabs.Trigger.Icon src={historyIcon} />
        <NativeTabs.Trigger.Label>{t('tabs.history')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="progress">
        <NativeTabs.Trigger.Icon src={progressIcon} />
        <NativeTabs.Trigger.Label>{t('tabs.progress')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="settings">
        <NativeTabs.Trigger.Icon src={settingsIcon} />
        <NativeTabs.Trigger.Label>{t('tabs.settings')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
