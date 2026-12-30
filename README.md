# Gain Tracker

App Android e iOS para registro de treinos de força, evolução de carga e recordes pessoais. Offline-first, em React Native e TypeScript.

**Estado:** etapa 1 (fundação) implementada, à espera da validação em simulador.

## Rodar

Requer Node 22.13+, e Xcode com CocoaPods (iOS) ou JDK 17+ com Android SDK (Android). O app usa build de desenvolvimento; não abre no Expo Go.

```bash
npm install
npm run ios
npm run android
```

## Verificar

```bash
npm run typecheck && npm run lint && npm run format:check && npm run tokens:check && npm run unused && npm test && npm run doctor
```

## Documentação

- [Arquitetura](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Skills, MCPs e qualidade](docs/AI_TOOLING.md)
- [Contexto e estado atual](docs/CONTEXT.md)
- [Identidade e design system](docs/DESIGN.md)
- [Tokens de design](docs/design-tokens.json)
