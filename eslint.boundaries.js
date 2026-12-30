const boundaries = require('eslint-plugin-boundaries');

/**
 * Camadas de docs/ARCHITECTURE.md: `ui → application → domain ← data`.
 * Fica separado para que tests/architecture.test.ts prove que um import proibido reprova.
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
      // Só o index.ts sobra aqui: é a entrada pública da feature.
      { type: 'feature', pattern: 'src/features/*', capture: ['feature'] },
      { type: 'core-domain', pattern: 'src/core/domain' },
      { type: 'core-db', pattern: 'src/core/db' },
      { type: 'core-platform', pattern: 'src/core/platform' },
      { type: 'design-system', pattern: 'src/core/design-system' },
      { type: 'i18n', pattern: 'src/core/i18n' },
      // Só o composition-root.ts sobra aqui.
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
              to: element('app', 'feature', 'design-system', 'i18n', 'composition-root'),
            },
          },
          {
            from: element('ui'),
            allow: {
              to: [
                sameFeature('ui'),
                sameFeature('application'),
                sameFeature('domain'),
                element('feature', 'core-domain', 'design-system', 'i18n'),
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
          { from: element('i18n'), allow: { to: element('i18n') } },
          {
            from: element('design-system'),
            allow: { to: element('design-system', 'core-domain', 'i18n') },
          },
          {
            from: element('composition-root'),
            allow: { to: element('feature', 'core-domain', 'core-db', 'core-platform') },
          },
        ],
      },
    ],
  },
};
