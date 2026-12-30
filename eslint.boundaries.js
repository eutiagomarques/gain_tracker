const boundaries = require('eslint-plugin-boundaries');

/**
 * Layers from docs/ARCHITECTURE.md: `ui → application → domain ← data`.
 * Kept apart so tests/architecture.test.ts can prove that a forbidden import fails.
 */
const sameFeature = (type) => ({
  element: { type, captured: { feature: '{{from.element.captured.feature}}' } },
});
const element = (...type) => ({ element: { type } });

/** @type {import('eslint').Linter.Config} */
module.exports = {
  files: ['src/**/*.{ts,tsx}'],
  ignores: ['src/**/*.test.{ts,tsx}', 'src/**/*.d.ts'],
  plugins: { boundaries },
  settings: {
    'boundaries/include': ['src/**/*.{ts,tsx}'],
    'boundaries/elements': [
      { type: 'app', pattern: 'src/app' },
      { type: 'domain', pattern: 'src/features/*/domain', capture: ['feature'] },
      { type: 'application', pattern: 'src/features/*/application', capture: ['feature'] },
      { type: 'data', pattern: 'src/features/*/data', capture: ['feature'] },
      { type: 'ui', pattern: 'src/features/*/ui', capture: ['feature'] },
      // Only index.ts is left here: the public entry of the feature.
      { type: 'feature', pattern: 'src/features/*', capture: ['feature'] },
      { type: 'core-domain', pattern: 'src/core/domain' },
      { type: 'core-db', pattern: 'src/core/db' },
      // Implementations: only composition-root.ts picks one.
      { type: 'platform-local', pattern: 'src/core/platform/local' },
      { type: 'core-platform', pattern: 'src/core/platform' },
      { type: 'design-system', pattern: 'src/core/design-system' },
      { type: 'i18n', pattern: 'src/core/i18n' },
      // Only composition-root.ts is left here.
      { type: 'composition-root', pattern: 'src/core' },
    ],
  },
  rules: {
    'boundaries/no-unknown-files': 'error',
    'boundaries/dependencies': [
      'error',
      {
        checkAllOrigins: true,
        default: 'disallow',
        policies: [
          { allow: { to: { module: { origin: ['external', 'core'] } } } },
          {
            from: element('domain', 'core-domain'),
            disallow: { to: { module: { origin: ['external', 'core'] } } },
            message: 'domain/ é TypeScript puro: não pode importar "{{to.module.source}}".',
          },
          {
            from: element('app'),
            allow: {
              to: element(
                'app',
                'core-platform',
                'feature',
                'design-system',
                'i18n',
                'composition-root',
              ),
            },
          },
          {
            from: element('ui'),
            allow: {
              to: [
                sameFeature('ui'),
                sameFeature('application'),
                sameFeature('domain'),
                element('feature', 'core-domain', 'core-platform', 'design-system', 'i18n'),
              ],
            },
          },
          {
            from: element('application'),
            allow: {
              to: [
                sameFeature('application'),
                sameFeature('domain'),
                element('core-domain', 'core-platform'),
              ],
            },
          },
          {
            from: element('data'),
            allow: {
              to: [sameFeature('data'), sameFeature('domain'), element('core-domain', 'core-db')],
            },
          },
          {
            from: element('domain'),
            allow: { to: [sameFeature('domain'), element('core-domain')] },
          },
          {
            from: element('feature'),
            allow: {
              to: ['ui', 'application', 'data', 'domain'].map(sameFeature),
            },
          },
          { from: element('core-domain'), allow: { to: element('core-domain') } },
          { from: element('core-db'), allow: { to: element('core-db', 'core-domain') } },
          {
            from: element('core-platform'),
            allow: { to: element('core-platform', 'core-domain') },
          },
          {
            from: element('platform-local'),
            allow: { to: element('platform-local', 'core-platform', 'core-domain') },
          },
          { from: element('i18n'), allow: { to: element('i18n') } },
          {
            from: element('design-system'),
            allow: { to: element('design-system', 'core-domain', 'i18n') },
          },
          {
            from: element('composition-root'),
            allow: {
              to: element('feature', 'core-domain', 'core-db', 'core-platform', 'platform-local'),
            },
          },
        ],
      },
    ],
  },
};
