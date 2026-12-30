import { ESLint } from 'eslint';
import tseslint from 'typescript-eslint';

import boundaries from '../eslint.boundaries';

const eslint = new ESLint({
  overrideConfigFile: true,
  overrideConfig: [
    {
      files: ['**/*.{ts,tsx}'],
      languageOptions: { parser: tseslint.parser },
      settings: { 'import/resolver': { typescript: true, node: true } },
    },
    boundaries,
  ],
});

async function errorsFor(filePath: string, code: string) {
  const [result] = await eslint.lintText(code, { filePath });
  return result?.messages.map((message) => message.ruleId) ?? [];
}

const forbidden = ['boundaries/dependencies'];

describe('layer boundaries', () => {
  it.each([
    ['react in domain', 'src/features/workout/domain/x.ts', 'react'],
    ['expo in core/domain', 'src/core/domain/x.ts', 'expo-haptics'],
    ['the design system in domain', 'src/features/workout/domain/x.ts', '@/core/design-system'],
    ['the schema in ui', 'src/features/routines/ui/x.tsx', '@/core/db'],
    ['data in ui', 'src/features/routines/ui/x.tsx', '../data/drizzle-routine-repository'],
    ['ui in application', 'src/features/workout/application/x.ts', '../ui/history-screen'],
    [
      'the inside of another feature',
      'src/features/progress/ui/x.tsx',
      '@/features/workout/ui/history-screen',
    ],
    ['the inside of a feature in a route', 'src/app/x.tsx', '@/features/workout/ui/history-screen'],
    ['a feature in the design system', 'src/core/design-system/x.ts', '@/features/workout'],
    [
      'a platform implementation in ui',
      'src/features/settings/ui/x.tsx',
      '@/core/platform/local/console-telemetry',
    ],
  ])('rejects %s', async (_, filePath, source) => {
    expect(await errorsFor(filePath, `import '${source}';`)).toEqual(forbidden);
  });

  it.each([
    ['core/domain in domain', 'src/features/workout/domain/x.ts', '@/core/domain/decimal'],
    ['the design system in ui', 'src/features/workout/ui/x.tsx', '@/core/design-system'],
    ['a public entry in a route', 'src/app/x.tsx', '@/features/workout'],
    ['react in ui', 'src/features/workout/ui/x.tsx', 'react'],
    ['the schema in data', 'src/features/routines/data/x.ts', '@/core/db'],
    ['a platform port in ui', 'src/features/settings/ui/x.tsx', '@/core/platform/telemetry'],
  ])('accepts %s', async (_, filePath, source) => {
    expect(await errorsFor(filePath, `import '${source}';`)).toEqual([]);
  });
});
