import '@/core/i18n';

import '@shopify/flash-list/jestSetup';
import { setUpTests } from 'react-native-reanimated';

import type * as TestDatabase from './support/test-database';

setUpTests();

// The package needs its native module. Its own mock renders a plain ScrollView.
jest.mock('react-native-keyboard-controller', () =>
  jest.requireActual<object>('react-native-keyboard-controller/jest'),
);

// Screens run on real SQL and real migrations. Each test file gets an empty database.
jest.mock('@/core/db/client', () => ({
  openDatabase: () => {
    const { createTestDatabase } =
      jest.requireActual<typeof TestDatabase>('./support/test-database');
    return Promise.resolve(createTestDatabase().database);
  },
}));

jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(() => Promise.resolve()),
  ImpactFeedbackStyle: { Light: 'light' },
}));
