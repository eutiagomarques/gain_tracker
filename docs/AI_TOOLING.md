# Skills, MCPs e qualidade

Skills revisadas (instruções e scripts lidos ou pesquisados por comandos perigosos) e copiadas para `.claude/skills`, para que a versão não mude sozinha. Todas declaram licença MIT.

| Skill | Origem | Commit | Papel |
|---|---|---|---|
| expo-router | expo/skills | 759923e | Rotas, abas nativas, folhas e modais |
| expo-native-ui | expo/skills | 759923e | Padrões de iOS e controles nativos |
| expo-design-system | expo/skills | 759923e | Tokens, tema e auditoria de valores fixos |
| expo-animation | expo/skills | 759923e | Movimento, gestos, háptica e movimento reduzido |
| expo-dev-client | expo/skills | 759923e | Build de desenvolvimento |
| eas-workflows | expo/skills | 759923e | CI/CD e builds de iOS e Android |
| react-native-best-practices | callstackincubator/agent-skills | 59e9d17 | FPS, inicialização, re-render e memória (imagens removidas) |
| react-native-testing | callstackincubator/agent-skills | 59e9d17 | Testing Library v14 |
| composition-patterns | vercel-labs/agent-skills | 18e8440 | APIs de componentes que escalam |

Não instaladas de propósito: `expo-project-structure` (organiza por tipo, e aqui é por feature) e skills de Firebase (entram na etapa 6: firestore, auth-basics, crashlytics, security-rules-auditor, de `firebase/agent-skills`).

| MCP | Estado | Papel |
|---|---|---|
| Expo | Conector ligado à conta | Docs, builds, logs e simuladores em nuvem (cobrados) |
| Context7 | Em `.mcp.json`, ativo a partir da próxima sessão | Docs atuais das demais bibliotecas |
| Firebase | Etapa 6: `claude mcp add firebase -- npx -y firebase-tools@latest mcp` | Projeto, regras e Crashlytics |
| Figma | Opcional | Só se o design passar a viver lá |

## Portões de qualidade (instalados na etapa 1)

| Ferramenta | Papel |
|---|---|
| TypeScript `strict` + `noUncheckedIndexedAccess` + `exactOptionalPropertyTypes` | Erros em compilação |
| ESLint 9, `eslint-config-expo`, `typescript-eslint` com tipos | Erros comuns e promessas soltas |
| `eslint-plugin-boundaries` | Reprova import que fure as camadas |
| Prettier, Husky, lint-staged, commitlint | Formato e commits padronizados |
| Jest, Testing Library, fast-check, better-sqlite3 | Unidade, propriedade, componente e SQL real |
| knip, expo-doctor | Código morto e versões incompatíveis |
| Maestro | Fluxos completos em aparelho ou simulador |

`eslint-plugin-react-native-a11y` ficou fora: só aceita ESLint até a 8. Acessibilidade é cobrada por consultas de papel e nome nos testes e por revisão com VoiceOver e TalkBack.
