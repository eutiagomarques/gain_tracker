const { defineConfig, globalIgnores } = require('eslint/config');
const expo = require('eslint-config-expo/flat');
const prettier = require('eslint-config-prettier');
const tseslint = require('typescript-eslint');

const boundaries = require('./eslint.boundaries');

module.exports = defineConfig([
  globalIgnores(['.claude/', '.expo/', 'android/', 'ios/', 'dist/', 'coverage/', 'expo-env.d.ts']),
  { linterOptions: { reportUnusedDisableDirectives: 'error' } },
  expo,
  {
    rules: {
      'import/no-named-as-default-member': 'off',
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.strictTypeChecked],
    languageOptions: {
      parserOptions: { projectService: true },
    },
    rules: {
      // A raiz do pacote traz todos os ícones para o bundle.
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'lucide-react-native',
              allowTypeImports: true,
              message: "Importe de 'lucide-react-native/icons/<nome>'.",
            },
          ],
        },
      ],
      // `as` exige um disable com justificativa. `as const` continua livre.
      '@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      '@typescript-eslint/no-confusing-void-expression': ['error', { ignoreArrowShorthand: true }],
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
    },
  },
  {
    files: ['src/**/*.tsx'],
    ignores: ['**/*.test.tsx'],
    rules: { 'react/jsx-no-literals': ['error', { noStrings: false }] },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/core/design-system/tokens.ts', '**/*.test.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'Literal[value=/^(#[0-9a-f]{3,8}|(rgb|hsl)a?\\(.*)$/i]',
          message: 'Use uma cor de tokens.ts.',
        },
        {
          selector:
            'Property[key.name=/^(margin|padding|gap|rowGap|columnGap|borderRadius|fontSize|lineHeight)/] > Literal[value>0]',
          message: 'Use uma medida de tokens.ts.',
        },
      ],
    },
  },
  boundaries,
  prettier,
]);
