# Identidade e design system

## Conceito

**A barra é o gráfico.** O símbolo mostra anilhas crescentes na ponta de uma barra: carga e progresso na mesma forma. A interface é neutra, como ferro e magnésio. Cor aparece quando algo aconteceu.

Posicionamento: o registro de força mais claro durante a série e o mais honesto sobre a evolução depois dela.

## Cor

- Use `brand` para a ação principal e para série concluída. Uma ação `brand` por tela.
- Use `pr` só para recorde pessoal. Se tudo brilha, o recorde perde valor.
- Use `active` para descanso em andamento.
- Use `danger` com ícone e texto. Não preencha botões com `danger`.
- As cores `plate-*` pertencem ao desenho da barra. Não as use como categorias de gráfico.
- `field` é o campo da marca: ícone, splash e rodapé do card.
- O tema segue o sistema. Ferro (escuro) e Magnésio (claro) têm a mesma hierarquia.

## Tipografia

- Archivo em tudo. Peso e tamanho criam a hierarquia.
- Números que mudam ou se comparam usam `tabular-nums`: carga, repetições, timer, tabelas e eixos.
- Nada abaixo de `caption` (13 px). Aceite o aumento de fonte do sistema sem cortar a linha da série.

## Espaço, forma e movimento

- Margem de tela `space-4`; blocos separados por `space-6`.
- Alvo mínimo `touch`. Durante o treino, `touch-workout`.
- Superfícies se separam por tom, não por sombra.
- Concluir série: resposta tátil leve e preenchimento em até 150 ms. Recorde: uma animação curta, sem bloquear a próxima série. Com movimento reduzido, só a troca de estado.

## Ícones e gráficos

- Ícones Lucide, traço 2, tamanho 20 ou 24, na cor do texto ao lado.
- Gráficos usam uma linha `brand` de 3 px, grade `line` e poucos rótulos diretos. Sem área em gradiente e sem 3D.

## Voz

- Direta e factual, em português do Brasil: "Recorde: 1RM estimado de 116,7 kg".
- Diga "estimado" para 1RM e calorias.
- Não culpe: "Meta desta semana: faltam 2 treinos", nunca "Você quebrou sua sequência".
- Sem emoji na interface.

## Componentes

### WorkoutScreen

Tela de treino em andamento, operável com uma mão e em um toque por série. Forneça exercício, séries, valores anteriores e fim do descanso. Linhas têm `touch-workout` de altura. Campos já vêm com a carga anterior. O descanso continua visível sem cobrir a série ativa.

![WorkoutScreen](design/WorkoutScreen-light.png)

### LoadedBar

Desenha a barra com as anilhas reais da série. Forneça a carga total, o peso da barra e as anilhas disponíveis. A altura indica o peso relativo, não a escala física. Se a carga não fecha com as anilhas, mostre só o número. Sempre acompanhe com texto, pois a cor não basta.

![LoadedBar](design/LoadedBar-light.png)

### ProgressChart

Linha de progressão por exercício. Forneça sessões com data e valor. O eixo de tempo é proporcional às datas. A primeira sessão é referência, não recorde. Recorde usa ponto maior e `pr`, e o último valor é rotulado no próprio ponto. Dê um resumo em texto para leitores de tela.

![ProgressChart](design/ProgressChart-light.png)

### ConsistencyGrid

Treinos por semana contra a meta do usuário. Forneça a contagem semanal e a meta. A sequência conta semanas, para que o descanso não quebre o progresso. Semana cumprida é cheia; não cumprida é vazada, e o número aparece sempre.

![ConsistencyGrid](design/ConsistencyGrid-light.png)

### ShareCard

Resumo pós-treino em 1080 × 1920, com a melhor série como herói. Forneça treino, melhor série, recordes, volume, duração e os outros exercícios em uma linha. Há uma versão adesivo, com fundo transparente, para pôr sobre foto. Mantenha texto fora dos 250 px do topo e da base do story.

![ShareCard](design/ShareCard-light.png)

### AppIcon

Ícone do app em iOS, Android e versões pequenas. Forneça os arquivos de `assets/brand`. Não gire o símbolo, não troque a anilha amarela de posição e não coloque texto no ícone.

![AppIcon](design/AppIcon-light.png)

### Button

Ações, selo de recorde e check de série. Um botão principal por tela. Exclusão usa ícone, texto e confirmação, sem preenchimento. O selo `pr` aparece só quando há recorde calculado.

![Button](design/Button-light.png)

Imagens `-dark.png` mostram o tema escuro. Os dados são de exemplo.
