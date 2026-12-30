const [packages, ...others] = require('jest-expo/jest-preset').transformIgnorePatterns;

/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  resolver: 'react-native-reanimated/jest/resolver',
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
  testPathIgnorePatterns: ['/node_modules/', '/.claude/', '/android/', '/ios/'],
  // These ship only ES modules, so Babel has to compile them for Jest.
  transformIgnorePatterns: [
    packages.replace('(?!(', '(?!(@shopify|fast-check|pure-rand|'),
    ...others,
  ],
  moduleNameMapper: {
    '^@/assets/(.*)$': '<rootDir>/assets/$1',
    '^@/(.*)$': '<rootDir>/src/$1',
    // The package points to ESM; Jest runs the CommonJS build.
    '^lucide-react-native/icons/(.*)$':
      '<rootDir>/node_modules/lucide-react-native/dist/cjs/icons/$1.js',
  },
};
