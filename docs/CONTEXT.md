# Contexto para continuar

Resumo do que foi decidido antes do código. Atualizado em 30/12/2026.

## Objetivo

App de portfólio para atrair clientes freelance, com padrão sênior e chance de virar produto. Inspirado no fluxo do Hevy e do Hevy Coach, sem copiar telas, textos ou conteúdo. Quem mantém o projeto tem nível intermediário a avançado e escreve em português do Brasil.

## Estado

- Etapas 1 e 2 implementadas, com o CI verde. Um só pull request, de `feat/etapa-2-exercicios-rotinas` para `main`, traz as duas, porque a branch da etapa 2 parte da etapa 1.
- **Próximo passo, depois da revisão e do OK: etapa 3 do `ROADMAP.md`**, numa branch nova.
- Pendente da etapa 2: mostrar os novos primitivos (campo de texto, opções, botão de ícone, rodapé) na galeria.
- Aceite da etapa 2 conferido: no Android em modo avião e no iOS em build Release sem Metro, a rotina continuou lá depois de encerrar o app.
- Build nativo e execução provados em simulador iOS 26.5 (Xcode 27.3) e emulador Android 37. Falta testar em aparelho físico.
- A etapa 1 junta duas implementações feitas em paralelo, uma neste Mac e outra em contêiner na nuvem. Base: a do Mac, provada nos simuladores. Da nuvem: portas `Telemetry` e `AuthGateway`, `composition-root.ts`, tela de erro, perfil local em Ajustes e testes.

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
- Migrações do Drizzle no app exigem importar `.sql` (`babel-plugin-inline-import` e `sql` em `sourceExts` do Metro). Provado na etapa 2, nos bundles das duas plataformas.

## O que a etapa 1 ensinou

- `react-dom` fica fixo na versão do `react`: sem isso o npm puxa a 19.3.1 por dependência transitiva e a instalação falha com ERESOLVE.
- TypeScript 6 não carrega mais `@types/*` sozinho: `types: ["jest", "node"]` no `tsconfig.json`.
- Os erros de tipo de CSS do template não existem aqui, porque o código de exemplo não foi usado.
- `NativeTabs` vem de `expo-router/native-tabs`. O caminho `unstable-native-tabs`, citado nas skills, é o antigo.
- Ícones Lucide entram por `lucide-react-native/icons/<nome>`. A raiz do pacote traz milhares de ícones, e o lint a reprova. As abas usam PNG gerado dos mesmos SVGs.
- Reanimated 4 nos testes: `resolver: 'react-native-reanimated/jest/resolver'` e `setUpTests()`.
- No Android de borda a borda, a rolagem não desvia do teclado. `Screen` usa `react-native-keyboard-controller`.
- Archivo é embutida no binário pelo plugin `expo-font`; não há carregamento em tempo de execução.
- `react-native-keyboard-controller` nos testes: usar o mock do próprio pacote (`/jest`), registrado em `tests/setup.ts`.
- A barra de abas nativa é desenhada pelo sistema: o Jest confere rotas e conteúdo, mas o toque nas abas só se testa no simulador.
- `core/platform/local` só é importado por `composition-root.ts`. A interface recebe as portas por `PlatformContext`, e o lint reprova o atalho.
- O `ErrorBoundary` da rota raiz substitui o layout inteiro, por isso traz o próprio `KeyboardProvider`.
- Não rodar `expo-doctor` por `npm run -s`: o modo silencioso faz verificações falharem.
- `expo-localization` ficou de fora: só há pt-BR. Entra quando houver outro idioma.

## O que a etapa 2 ensinou

- O Babel guarda em cache o arquivo que importa o `.sql`. Se só o `.sql` mudar, abrir o Metro com `-c`.
- `PRAGMA foreign_keys = ON` vem depois das migrações. Ligado antes, recriar uma tabela numa migração apagaria os filhos em cascata.
- O aviso de mudança do `expo-sqlite` dispara por linha e antes do commit. Os repositórios avisam por conta própria (`core/db/changes.ts`), uma vez, depois da transação.
- No iOS o conteúdo passa por baixo do cabeçalho translúcido. Tela com busca fixa, fora da rolagem, precisa de cabeçalho opaco (`solidHeader` em `app/_layout.tsx`).
- O teclado numérico do iOS não tem tecla de fechar. O rodapé de `Screen` sobe com o teclado para a ação principal nunca ficar escondida.
- `usePreventRemove`: antes de `repeat()` ou de liberar a saída, a condição tem de virar `false` no mesmo gesto. É o que `settle()` faz no rascunho.
- `fast-check` 5 e FlashList 2 só publicam ESM: entram em `transformIgnorePatterns` do Jest, e o primeiro se importa com `import * as fc`.
- O teste de arquitetura usa caminhos de arquivos reais. Ao apagar um arquivo citado lá, a regra deixa de ser exercitada e o teste falha.
- Exercícios por tempo, como prancha, ficaram fora do catálogo até o app registrar duração.

## Versões instaladas no teste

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
