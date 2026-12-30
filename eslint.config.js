const { defineConfig } = require('eslint/config');
const expo = require('eslint-config-expo/flat');
const prettier = require('eslint-config-prettier/flat');
const boundaries = require('eslint-plugin-boundaries');
const tseslint = require('typescript-eslint');

const FEATURE_CAPTURE = { capture: ['feature'] };

/** Same feature as the importing file. */
const sameFeature = (...types) => ({
  element: { types, captured: { feature: '{{ from.element.captured.feature }}' } },
});
const element = (...types) => ({ element: { types } });

const PLATFORM_PACKAGES = [
  'react',
  'react-dom',
  'react-native',
  'react-native-*',
  'expo',
  'expo-*',
  '@expo/*',
  'drizzle-orm',
  'firebase',
  '@react-native-firebase/*',
];

const bannedInPureLayers = {
  patterns: [
    {
      group: PLATFORM_PACKAGES.flatMap((name) => [name, `${name}/**`]),
      message: 'Esta camada é TypeScript puro: não importa React, Expo, Drizzle nem Firebase.',
    },
  ],
};

module.exports = defineConfig([
  { ignores: ['node_modules/**', '.expo/**', 'dist/**', 'coverage/**', 'ios/**', 'android/**'] },
  expo,
  {
    files: ['*.js'],
    languageOptions: { globals: { __dirname: 'readonly' } },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    extends: [tseslint.configs.recommendedTypeChecked],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: __dirname } },
    plugins: { boundaries },
    settings: {
      'boundaries/include': ['src/**/*'],
      'boundaries/elements': [
        { type: 'app', pattern: 'src/app' },
        { type: 'feature-domain', pattern: 'src/features/*/domain', ...FEATURE_CAPTURE },
        { type: 'feature-application', pattern: 'src/features/*/application', ...FEATURE_CAPTURE },
        { type: 'feature-data', pattern: 'src/features/*/data', ...FEATURE_CAPTURE },
        { type: 'feature-ui', pattern: 'src/features/*/ui', ...FEATURE_CAPTURE },
        { type: 'feature-entry', pattern: 'src/features/*', ...FEATURE_CAPTURE },
        { type: 'core-domain', pattern: 'src/core/domain' },
        { type: 'platform-local', pattern: 'src/core/platform/local' },
        { type: 'platform', pattern: 'src/core/platform' },
        { type: 'design-system', pattern: 'src/core/design-system' },
        { type: 'i18n', pattern: 'src/core/i18n' },
        { type: 'composition-root', pattern: 'src/core' },
      ],
    },
    rules: {
      'boundaries/no-unknown-files': 'error',
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          checkUnknownLocals: true,
          policies: [
            {
              from: element('app'),
              allow: {
                to: element(
                  'composition-root',
                  'feature-entry',
                  'platform',
                  'design-system',
                  'i18n',
                ),
              },
            },
            {
              from: element('composition-root'),
              allow: { to: element('platform', 'platform-local', 'feature-entry', 'core-domain') },
            },
            {
              from: element('feature-entry'),
              allow: {
                to: sameFeature(
                  'feature-ui',
                  'feature-application',
                  'feature-domain',
                  'feature-data',
                ),
              },
            },
            {
              from: element('feature-ui'),
              allow: {
                to: [
                  sameFeature('feature-application', 'feature-domain'),
                  element('feature-entry', 'core-domain', 'platform', 'design-system', 'i18n'),
                ],
              },
            },
            {
              from: element('feature-application'),
              allow: { to: [sameFeature('feature-domain'), element('core-domain', 'platform')] },
            },
            {
              from: element('feature-data'),
              allow: { to: [sameFeature('feature-domain'), element('core-domain')] },
            },
            { from: element('feature-domain'), allow: { to: element('core-domain') } },
            { from: element('platform'), allow: { to: element('core-domain') } },
            { from: element('platform-local'), allow: { to: element('platform', 'core-domain') } },
            { from: element('design-system'), allow: { to: element('i18n') } },
          ],
        },
      ],
      // Flags i18next.use(), which is the documented call.
      'import/no-named-as-default-member': 'off',
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      'react/jsx-no-literals': ['error', { noStrings: false }],
      'no-restricted-syntax': [
        'error',
        {
          selector: 'Literal[value=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i]',
          message: 'Use uma cor de design-system/tokens.ts.',
        },
      ],
    },
  },
  {
    files: ['src/features/*/domain/**', 'src/core/domain/**'],
    rules: { 'no-restricted-imports': ['error', bannedInPureLayers] },
  },
  {
    // Generated from docs/design-tokens.json: the only place where raw colors live.
    files: ['src/core/design-system/tokens.ts'],
    rules: { 'no-restricted-syntax': 'off' },
  },
  {
    files: ['src/**/*.test.{ts,tsx}'],
    rules: { 'react/jsx-no-literals': 'off', 'boundaries/dependencies': 'off' },
  },
  prettier,
]);
