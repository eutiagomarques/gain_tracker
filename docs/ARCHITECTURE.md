# Arquitetura

**Feature-first, com Clean Architecture leve dentro de cada feature.** Portas só onde existe troca real: persistência, autenticação, telemetria, sincronização, relógio e sensores.

## Stack

Expo SDK 58, React Native 0.88, React 19.3, TypeScript 6.0, Expo Router, `expo-sqlite` + Drizzle, Zustand, Zod, Reanimated, FlashList, `react-native-svg` + d3-scale/d3-shape, i18next.

## Pastas

```
src/
  app/                     rotas do Expo Router, sem regra de negócio
  features/
    workout/               sessão ativa, séries, descanso
      domain/              entidades, regras e portas (TypeScript puro)
      application/         casos de uso: completeSet, finishWorkout
      data/                DrizzleWorkoutRepository, mapeadores
      ui/                  telas, componentes, hooks
      index.ts             única entrada pública da feature
    routines/  exercises/  progress/  streaks/  sharing/  settings/
  core/
    domain/                Result, ids, unidades, Clock
    db/                    schema, migrações, cliente
    platform/              Telemetry, AuthGateway, SyncEngine (portas e versões locais)
    design-system/         tokens, tema, primitivos
    i18n/
    composition-root.ts    único lugar que escolhe implementações
```

`ui → application → domain ← data`. O lint reprova qualquer outra direção.

## Decisões

### 1. SQLite com Drizzle
Histórico, volume, 1RM e PR são consultas relacionais com agregação. SQLite resolve isso no aparelho, com transações e migrações versionadas. Drizzle dá tipos e SQL legível, e as mesmas migrações rodam nos testes.

- **WatermelonDB:** traz um protocolo de sync próprio e o último release é de julho de 2025.
- **MMKV:** ótimo para chave-valor, sem consultas. Preferências usam `expo-sqlite/kv-store`, sem outra dependência nativa.
- **Só Firestore:** prenderia regras e consultas ao fornecedor desde o primeiro dia.

### 2. Firebase replica, não substitui
Trocar `DrizzleRepository` por `FirestoreRepository` perderia SQL e offline completo. O repositório local fica. Entra um `SyncEngine`:

```
tela → caso de uso → repositório SQLite → tabela outbox (mesma transação)
                                              ↓
                              SyncEngine ↔ Firestore
```

Desde a etapa 2: ids UUIDv7 gerados no aparelho, `updated_at` e `deleted_at` em `exercise` e `routine`. A outbox só nasce na etapa 6; na primeira conexão, tudo que existe é enviado.

- Treino concluído vira um documento com as séries embutidas: uma leitura por treino.
- Conflito: última escrita vence por agregado, com horário do servidor. Exclusão usa marca, não remoção.
- PR e sequência não sincronizam. Cada aparelho recalcula.

### 3. Portas de plataforma
```ts
export interface Telemetry {
  track(event: AppEvent): void;              // união discriminada, sem texto livre
  recordError(error: unknown, context?: ErrorContext): void;
  startTrace(name: TraceName): Trace;
}
export interface AuthGateway {
  observeSession(listener: (session: Session) => void): Unsubscribe;
}
```
No MVP: `ConsoleTelemetry` e `LocalAuthGateway` (perfil local). Na etapa 6: versões Firebase, ligadas em `composition-root.ts`.

### 4. Plano separado de execução
`routine` é o modelo; `workout` guarda uma cópia do que foi feito. Editar a rotina não altera o passado. Essa separação permite que, na etapa 7, um coach publique rotinas para um aluno sem tocar na execução.

### 5. Estado
Dados persistidos vêm de consultas observáveis. Zustand guarda só estado efêmero da sessão. TanStack Query entra apenas se houver API remota.

### 6. Gráficos próprios
`victory-native` 45 exige Skia ≥ 2.15.5 e o SDK 58 fixa 2.14.0. Linha e barras em SVG com d3 bastam, e pesam menos.

### 7. Rotina é um agregado
O repositório lê e grava a rotina inteira, com exercícios e séries, numa transação. Os ids dos filhos se mantêm, mas só a rotina tem `updated_at` e `deleted_at`: é ela a unidade de conflito na sincronização.

O editor trabalha num rascunho e só grava ao salvar, porque uma rotina pela metade não serve. É o oposto do treino em execução, em que cada série é gravada na hora.

### 8. Catálogo de exercícios
- Vem no código (`features/exercises/data/catalog.ts`), escrito para o app, sem conteúdo de terceiros.
- Ids fixos e legíveis, iguais em todos os aparelhos: uma rotina sincronizada aponta para o mesmo exercício. Um id publicado não muda.
- Copiado para o SQLite a cada início, gravando só o que mudou. O app novo atualiza o catálogo sem migração.
- Não pode ser editado nem excluído. O exercício personalizado pode; excluído, some da busca e continua nas rotinas que o usam.

### 9. Ordenar com botões
Rotinas e exercícios sobem e descem por botões, e não por arrastar. Funciona com leitor de tela e com uma mão, sem outra dependência.

## Modelo inicial

`exercise`, `routine`, `routine_exercise`, `routine_set`, `workout`, `workout_exercise`, `workout_set`, `personal_record` (cache recalculável). As quatro primeiras existem desde a etapa 2. Tipo de série, RPE, descanso e notas entram na etapa 3, por migração aditiva.

Regras:
- **1RM:** Epley, `carga × (1 + reps/30)`; com 1 repetição, a própria carga. Só séries de trabalho com até 10 repetições.
- **PR:** maior carga, maior volume de série e melhor 1RM. Aquecimento não conta. A primeira sessão é referência. Editar ou excluir treino recalcula.
- **Sequência:** semanas seguidas com a meta cumprida. A semana atual não quebra a sequência antes de acabar.

## Testes

| Nível | Alvo | Ferramenta |
|---|---|---|
| Unidade e propriedade | 1RM, PR, sequência, anilhas, unidades | Jest, fast-check |
| Integração | Repositórios com migrações reais | better-sqlite3 |
| Componente | Concluir série, timer, erros, acessibilidade | Testing Library |
| Ponta a ponta | Criar rotina, treinar offline, fechar o app, retomar, compartilhar | Maestro |

Os testes de integração usam o SQLite do Node, não o do aparelho. O fluxo Maestro cobre essa diferença.

## Já verificado

Num projeto descartável, em 30/12/2026: `expo-doctor` 20/20, migração do Drizzle em SQLite real, teste com Testing Library 14, lint reprovando `domain → data` e bundle Android. Na etapa 1, build nativo e execução no simulador iOS e no emulador Android. Na etapa 2, migrações e catálogo no SQLite dos dois, e rotina mantida após encerrar o app sem rede. **Falta verificar:** aparelho físico, nas duas plataformas.
