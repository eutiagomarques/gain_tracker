# Gain Tracker

App Expo (Android e iOS) para registro de treinos de força. Offline-first. Código em inglês, textos do produto em pt-BR via i18n.

Leia antes de mudar algo: `docs/CONTEXT.md`, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`. Visual: `docs/DESIGN.md` e `docs/design-tokens.json`.

## Regras que não se quebram

- `domain/` é TypeScript puro: não importa React, Expo, Drizzle nem Firebase.
- `ui/` não importa `data/`. Fala com casos de uso e portas.
- SQLite é a fonte de verdade no aparelho. Firebase é réplica, nunca substituto do repositório.
- Carga é inteiro em gramas (`loadGrams`). Conversão para kg/lb só na apresentação.
- PR, 1RM, volume e sequência são derivados das séries. Cache pode ser apagado e recalculado.
- Série concluída é gravada na hora. Timer guarda o instante de término, não conta ticks.
- Sem `any`, `as` sem justificativa, cor ou espaçamento fora dos tokens, nem texto fixo em componente.
- Todo controle tem rótulo e papel de acessibilidade e alvo de 48 px (56 durante o treino).

## Versões

Instale com `npx expo install`. TypeScript fica em 6.0.x: `typescript-eslint` ainda não aceita a 7. Não use `victory-native`: a versão atual exige um Skia mais novo que o do SDK 58.

## Pronto significa

`typecheck`, `lint`, `test` e `expo-doctor` passam, a mudança foi vista em tema claro e escuro, e a regra de negócio nova tem teste.
