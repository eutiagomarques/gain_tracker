# Contexto para continuar

Resumo do que foi decidido antes do código. Atualizado em 30/12/2026.

## Objetivo

App de portfólio para atrair clientes freelance, com padrão sênior e chance de virar produto. Inspirado no fluxo do Hevy e do Hevy Coach, sem copiar telas, textos ou conteúdo. Quem mantém o projeto tem nível intermediário a avançado e escreve em português do Brasil.

## Estado

- Planejamento aprovado. **Próximo passo: etapa 1 do `ROADMAP.md`.**
- Nenhum código do app existe ainda.
- Falta provar build nativo e execução em iOS e Android.

## Forma de trabalho

- `main` estável; uma branch por etapa (`feat/etapa-1-fundacao`); commits pequenos no padrão Conventional Commits.
- Ao fim de cada etapa: mostrar o resultado e esperar o OK antes da seguinte. Pull request só quando pedido.
- Builds e simuladores em nuvem do Expo podem ter custo: perguntar antes. Preferir simuladores locais.
- Novas dependências precisam justificar o peso.

## O que os testes prévios ensinaram

Num projeto descartável com o template `default@sdk-58`:

- `expo-doctor` 20/20, bundle Android, migração do Drizzle em `better-sqlite3` e teste com Testing Library 14 passaram.
- `render` e `userEvent` da Testing Library 14 são assíncronos: usar `await`. O pacote pede `test-renderer`, e `jest-expo` pede `@react-native/jest-preset` 0.88.
- `eslint-plugin-boundaries` 7: usar a regra `boundaries/dependencies` com `policies`. `element-types` e `rules` funcionam, mas estão obsoletos.
- Logo após criar o projeto, `tsc` reclamou de tipos de CSS (`global.css`, `*.module.css`) do código de exemplo. Não investigado: ver se some ao remover o exemplo ou ao gerar `expo-env.d.ts`.
- `eslint-plugin-react-native-a11y` só aceita ESLint até a 8. `typescript-eslint` só aceita TypeScript abaixo de 6.1. `victory-native` 45 pede Skia mais novo que o do SDK 58.
- `withExclusiveTransactionAsync` abre outra conexão e ignora `PRAGMA foreign_keys`. Para manter chaves estrangeiras, usar `withTransactionAsync`.
- Migrações do Drizzle no app exigem importar `.sql` (`babel-plugin-inline-import` e `sql` em `sourceExts` do Metro). Ainda não testado no bundle.

### Versões instaladas no teste

| Pacote | Versão |
|---|---|
| @commitlint/cli | ^21.3.0 |
| @commitlint/config-conventional | ^21.3.0 |
| @expo/ui | ~58.2.1 |
| @react-native/jest-preset | ^0.88.2 |
| @shopify/flash-list | ~2.3.2 |
| @testing-library/react-native | ^14.2.0 |
| @types/better-sqlite3 | ^9.6.0 |
| @types/d3-scale | ^4.0.9 |
| @types/d3-shape | ^3.2.0 |
| @types/jest | 30.0.0 |
| @types/react | ~19.3.0 |
| babel-plugin-inline-import | ^3.0.0 |
| better-sqlite3 | ^13.2.0 |
| d3-scale | ^4.0.3 |
| d3-shape | ^3.2.1 |
| drizzle-kit | ^0.31.11 |
| drizzle-orm | ^0.45.4 |
| eslint | ^9.39.5 |
| eslint-config-expo | ^58.0.4 |
| eslint-config-prettier | ^10.2.0 |
| eslint-plugin-boundaries | ^7.4.5 |
| expo | ~58.1.5 |
| expo-constants | ~58.0.16 |
| expo-crypto | ~58.0.9 |
| expo-dev-client | ~58.0.23 |
| expo-device | ~58.0.5 |
| expo-font | ~58.0.12 |
| expo-glass-effect | ~58.0.6 |
| expo-haptics | ~58.0.8 |
| expo-image | ~58.0.19 |
| expo-keep-awake | ~58.0.4 |
| expo-linking | ~58.0.18 |
| expo-localization | ~58.0.5 |
| expo-notifications | ~58.1.12 |
| expo-router | ~58.1.2 |
| expo-sharing | ~58.0.25 |
| expo-splash-screen | ~58.0.16 |
| expo-sqlite | ~58.0.20 |
| expo-status-bar | ~58.0.6 |
| expo-symbols | ~58.0.5 |
| expo-system-ui | ~58.0.7 |
| expo-web-browser | ~58.1.0 |
| fast-check | ^5.0.1 |
| husky | ^9.1.7 |
| i18next | ^27.2.17 |
| jest | ~30.5.2 |
| jest-expo | ~58.0.18 |
| knip | ^6.59.0 |
| lint-staged | ^17.7.1 |
| lucide-react-native | ^1.97.0 |
| prettier | ^3.10.3 |
| react | 19.3.0 |
| react-dom | 19.3.0 |
| react-i18next | ^18.0.5 |
| react-native | 0.88.2 |
| react-native-gesture-handler | ~3.3.0 |
| react-native-keyboard-controller | 1.22.7 |
| react-native-reanimated | 4.7.1 |
| react-native-safe-area-context | ~5.11.1 |
| react-native-screens | ~4.31.0 |
| react-native-svg | 15.16.0 |
| react-native-view-shot | 6.1.1 |
| react-native-web | ~0.21.4 |
| react-native-worklets | 0.13.3 |
| test-renderer | ^1.3.4 |
| typescript | ~6.0.3 |
| typescript-eslint | ^8.79.0 |
| zod | ^4.6.7 |
| zustand | ^5.1.1 |
