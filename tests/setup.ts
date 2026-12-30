import '@/core/i18n';

import { setUpTests } from 'react-native-reanimated';

setUpTests();

// The package needs its native module. Its own mock renders a plain ScrollView.
jest.mock('react-native-keyboard-controller', () =>
  jest.requireActual<object>('react-native-keyboard-controller/jest'),
);

jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(() => Promise.resolve()),
  ImpactFeedbackStyle: { Light: 'light' },
}));
