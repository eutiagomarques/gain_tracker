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

describe('fronteiras entre camadas', () => {
  it.each([
    ['react no domain', 'src/features/workout/domain/x.ts', 'react'],
    ['expo no core/domain', 'src/core/domain/x.ts', 'expo-haptics'],
    ['design system no domain', 'src/features/workout/domain/x.ts', '@/core/design-system'],
    ['ui no application', 'src/features/workout/application/x.ts', '../ui/workout-screen'],
    [
      'interior de outra feature',
      'src/features/progress/ui/x.tsx',
      '@/features/workout/ui/workout-screen',
    ],
    ['interior de feature na rota', 'src/app/x.tsx', '@/features/workout/ui/workout-screen'],
    ['feature no design system', 'src/core/design-system/x.ts', '@/features/workout'],
  ])('reprova %s', async (_, filePath, source) => {
    expect(await errorsFor(filePath, `import '${source}';`)).toEqual(forbidden);
  });

  it.each([
    ['core/domain no domain', 'src/features/workout/domain/x.ts', '@/core/domain/decimal'],
    ['design system na ui', 'src/features/workout/ui/x.tsx', '@/core/design-system'],
    ['entrada pública na rota', 'src/app/x.tsx', '@/features/workout'],
    ['react na ui', 'src/features/workout/ui/x.tsx', 'react'],
  ])('aceita %s', async (_, filePath, source) => {
    expect(await errorsFor(filePath, `import '${source}';`)).toEqual([]);
  });
});
