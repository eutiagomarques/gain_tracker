import { Tabs } from 'expo-router/js-tabs';
import type { LucideIcon } from 'lucide-react-native';
import ChartLine from 'lucide-react-native/icons/chart-line';
import Dumbbell from 'lucide-react-native/icons/dumbbell';
import History from 'lucide-react-native/icons/history';
import Settings from 'lucide-react-native/icons/settings';
import { type ColorValue, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { icon, space, typography, useTheme } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';

const tabIcon = (Icon: LucideIcon) =>
  function TabIcon({ color }: { color: ColorValue }) {
    return <Icon size={icon.md} strokeWidth={icon.strokeWidth} color={color} />;
  };

const TABS = [
  { name: 'index', title: 'tabs.workout', tabBarIcon: tabIcon(Dumbbell) },
  { name: 'history', title: 'tabs.history', tabBarIcon: tabIcon(History) },
  { name: 'progress', title: 'tabs.progress', tabBarIcon: tabIcon(ChartLine) },
  { name: 'settings', title: 'tabs.settings', tabBarIcon: tabIcon(Settings) },
] as const;

export default function TabsLayout() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { fontScale } = useWindowDimensions();
  const { bottom } = useSafeAreaInsets();
  // The default height clips the label. This one also grows with the system font size.
  const contentHeight = icon.md + typography.caption.lineHeight * fontScale + space[4];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.brand,
        tabBarInactiveTintColor: colors.inkMuted,
        tabBarLabelStyle: typography.caption,
        tabBarLabelPosition: 'below-icon',
        tabBarStyle: { height: contentHeight + bottom },
      }}
    >
      {TABS.map(({ name, title, tabBarIcon }) => (
        <Tabs.Screen key={name} name={name} options={{ title: t(title), tabBarIcon }} />
      ))}
    </Tabs>
  );
}
