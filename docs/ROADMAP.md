# Roadmap

Cada etapa termina com algo utilizável, testes passando e telas nos dois temas.

## MVP

### Etapa 1: Fundação
Projeto Expo, portões de qualidade, CI, tokens em código, temas, fonte, primitivos (Button, Text, Card, NumberField, SetCheck), navegação por abas, i18n, ícone e splash.
**Aceite:** CI verde; galeria de componentes nos dois temas; import proibido reprova no lint; app abre em Android e iOS.

### Etapa 2: Exercícios e rotinas
Schema e migrações, catálogo inicial, exercício personalizado, busca e filtro, criar, editar, ordenar e duplicar rotina.
**Aceite:** rotina criada sem internet permanece após fechar o app; repositórios testados com SQL real.

### Etapa 3: Treino em execução
Sessão ativa, séries com valores anteriores, tipos de série, RPE, notas, timer com notificação, barra carregada, retomada após fechamento.
**Aceite:** série registrada em um toque quando a carga se repete; encerrar o app no meio do treino não perde série; timer certo após bloquear a tela.

### Etapa 4: Histórico, PRs e consistência
Histórico, detalhe e edição, detecção e lista de PRs, sequência semanal e visão mensal.
**Aceite:** editar ou excluir treino antigo corrige os PRs; propriedades testadas com dados gerados.

### Etapa 5: Evolução e compartilhamento
Gráficos de carga, volume e 1RM; card de story e adesivo; exportação CSV; revisão de acessibilidade e desempenho; README, vídeo e versão beta.
**Aceite:** imagem 1080 × 1920 sai pela folha de compartilhamento; histórico com 1.000 treinos rola sem travar; beta em TestFlight e teste interno do Google Play.

## Evolução

### Etapa 6: Conta e nuvem
Firebase Auth, SyncEngine com Firestore, regras de segurança testadas, Crashlytics, Analytics e Performance com consentimento, exclusão de conta.
**Aceite:** dois aparelhos convergem após uso offline; o app segue completo sem conta.

### Etapa 7: Coach
Convite, vínculo com consentimento, publicar rotina para aluno, acompanhar execução e comentar treino. Sem chat e sem cobrança na primeira versão.
**Aceite:** aluno revoga o acesso e o coach perde a leitura imediatamente; regras testadas para os dois papéis.
**Por que aqui:** depende de contas, sync e permissões. Antes disso seria só uma tela de demonstração.

## Integrações

### Etapa 8: Strava
OAuth com troca de token em Cloud Function, porque o segredo não pode ir no app. Envio manual ou automático pelo formato JSON de musculação, com exercícios, cargas e repetições.
**Aceite:** treino aparece uma única vez, mesmo com nova tentativa.
**Atenção:** a URL base da API muda a partir de 4/1/2027. A imprensa relata exigência de assinatura para desenvolvedores; confirmar antes de começar.

### Etapa 9: Saúde e sensores
Apple Health e Health Connect; cinta cardíaca pelo serviço BLE padrão de frequência cardíaca; faixa ao vivo no treino; calorias sempre como estimativa.
**Aceite:** perder o sinal da cinta não interrompe o treino; testado com cinta real.

## Riscos

| Risco | Resposta |
|---|---|
| Escopo grande demais | Portfólio publicável na etapa 5; o resto é aditivo |
| iOS exige macOS para simulador local | EAS Build e simulador em nuvem, ambos com limites ou custo |
| Licença de imagens de exercícios | Só catálogo com licença verificada; começar com texto |
| Nome parecido com apps existentes (GainTrack, GainLogger, Gains) | Manter como nome de projeto; checar marca e lojas antes de publicar |
| Semelhança com o Hevy | Inspiração em fluxo, sem copiar telas, textos ou conteúdo |
