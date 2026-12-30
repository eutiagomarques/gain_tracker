# Gain Tracker

App Android e iOS para registro de treinos de força, evolução de carga e recordes pessoais. Offline-first, em React Native e TypeScript.

**Estado:** etapas 1 (fundação) e 2 (exercícios e rotinas) implementadas. Próxima: treino em execução.

- [Arquitetura](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Skills, MCPs e qualidade](docs/AI_TOOLING.md)
- [Contexto e estado atual](docs/CONTEXT.md)
- [Identidade e design system](docs/DESIGN.md)
- [Tokens de design](docs/design-tokens.json)

## Rodar

Requer Node 26 e, para o build nativo, Xcode com CocoaPods ou Android Studio.

```bash
npm install
npm run ios      # ou: npm run android
npm start        # Metro, quando o app já está instalado
```

O Android precisa de `JAVA_HOME` e `ANDROID_HOME`. No macOS, com o Android Studio instalado:

```bash
export JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"
export ANDROID_HOME="$HOME/Library/Android/sdk"
```

`npm run check` roda formato, lint, tipos, testes, knip e expo-doctor. A galeria de componentes fica em Ajustes, só em desenvolvimento.

Para mudar o banco, edite `src/core/db/schema.ts` e gere a migração. Uma migração já publicada não se edita:

```bash
npm run db:generate -- --name descreva_a_mudanca
```

O Babel embute o `.sql` no código e não percebe quando só ele muda. Depois de gerar, abra o Metro com `npx expo start --dev-client -c`.
