module.exports = {
  preset: 'jest-expo',
  // Loads the JavaScript version of Reanimated and Worklets: Jest has no native modules.
  resolver: 'react-native-reanimated/jest/resolver.js',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    // Jest runs CommonJS, and the package points React Native to its ES modules.
    '^lucide-react-native/icons/(.*)$':
      '<rootDir>/node_modules/lucide-react-native/dist/cjs/icons/$1.js',
  },
  testMatch: ['<rootDir>/src/**/*.test.{ts,tsx}'],
};
