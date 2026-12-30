import '@/core/i18n';

import { setUpTests } from 'react-native-reanimated';

setUpTests();

jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(() => Promise.resolve()),
  ImpactFeedbackStyle: { Light: 'light' },
}));
