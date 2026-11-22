# Capacidade: phone-shell

## ADDED Requirements

### Requirement: Casca de smartphone com tela inicial
O sistema SHALL exibir uma tela de smartphone com barra de status, câmera frontal, tela inicial com ícones de apps e dock inferior.

#### Scenario: Visitante abre o portfólio
- **WHEN** a página é carregada
- **THEN** a tela inicial é exibida com os ícones dos apps ProjTok, TechZap, InstaMe e Files
- **AND** o dock inferior mostra os apps Contacts, Browser, Messages e Music

### Requirement: Barra de status e câmera frontal
O sistema SHALL exibir no topo da tela a hora real do dispositivo, indicadores de sinal, wifi e bateria, e uma ilha com a câmera frontal no centro.

#### Scenario: Hora real
- **WHEN** o minuto do relógio do dispositivo muda
- **THEN** a hora exibida na barra de status é atualizada

#### Scenario: Nível de bateria
- **WHEN** o navegador expõe o nível da bateria
- **THEN** o indicador de bateria reflete o nível real
- **WHEN** o navegador não expõe o nível da bateria
- **THEN** o indicador aparece cheio

#### Scenario: Mobile real
- **WHEN** o portfólio é aberto em um dispositivo móvel real
- **THEN** a barra de status simulada, a ilha e a moldura não são exibidas

### Requirement: Dock apenas na tela inicial
O dock inferior SHALL aparecer somente na tela inicial; com um app aberto, o app SHALL ocupar toda a altura da tela, sem o dock sobreposto.

#### Scenario: App aberto
- **WHEN** o visitante abre qualquer app
- **THEN** o dock não é exibido
- **AND** o conteúdo do app não fica sob nenhum elemento do dock

#### Scenario: Contato a partir de qualquer app
- **WHEN** o visitante está dentro de um app
- **THEN** ele chega ao app Contacts com no máximo dois gestos: voltar para a home e tocar no ícone no dock

### Requirement: Abertura de apps
O sistema SHALL abrir um app ao tocar em seu ícone, na tela inicial ou no dock.

#### Scenario: Abrir app
- **WHEN** o visitante toca no ícone de um app
- **THEN** o app é exibido com a transição de abertura

### Requirement: Navegação por gestos
O sistema SHALL oferecer gestos de navegação no estilo de um smartphone: arrastar para cima a partir da barra inferior volta à tela inicial, e arrastar para dentro a partir de uma borda lateral volta um passo.

#### Scenario: Voltar à home
- **WHEN** o visitante arrasta para cima a partir da barra inferior com um app aberto
- **THEN** a tela inicial é exibida
- **WHEN** o visitante toca na barra inferior
- **THEN** a tela inicial é exibida

#### Scenario: Voltar um passo
- **WHEN** o visitante arrasta para dentro a partir da borda esquerda ou direita
- **THEN** o sistema volta um passo: de uma nota para a lista de arquivos, da lista de arquivos para a tela Browse, da conversa para a lista (TechZap), de um destaque ou post para o perfil (InstaMe), dos comentários para o feed (ProjTok), e de qualquer outro app para a home

#### Scenario: Sem passo anterior
- **WHEN** o visitante executa um gesto de voltar na tela inicial
- **THEN** nada acontece

#### Scenario: Teclado
- **WHEN** o visitante pressiona Escape
- **THEN** o sistema volta um passo, como no gesto lateral

### Requirement: Transições entre telas
O sistema SHALL animar a troca de telas: abrir um app dá zoom a partir do centro, voltar à home encolhe o app, entrar em uma sub-tela desliza para a esquerda e voltar um passo desliza para a direita.

#### Scenario: Troca de tela
- **WHEN** a navegação muda de tela
- **THEN** a tela atual sai com animação antes de a nova tela entrar com animação

#### Scenario: Movimento reduzido
- **WHEN** `prefers-reduced-motion` está ativo
- **THEN** as transições usam apenas um fade, sem deslizar nem escalar

#### Scenario: Navegação durante animação
- **WHEN** uma transição está em andamento
- **THEN** novas ações de navegação são ignoradas até ela terminar

### Requirement: Preservação de estado entre telas
O sistema SHALL manter o estado de cada app (posição do feed, filtro ativo, local aberto no Files) ao sair e retornar.

#### Scenario: Retorno ao Files
- **WHEN** o visitante abre um local no Files e volta à home
- **AND** reabre o Files
- **THEN** o local continua aberto

### Requirement: Largura estável do aparelho
O aparelho SHALL manter a mesma largura em todas as telas e apps, independentemente do conteúdo.

#### Scenario: Troca de app
- **WHEN** o visitante abre qualquer app
- **THEN** a largura do aparelho não muda

### Requirement: Widget de calendário na tela inicial
A tela inicial SHALL exibir, no meio do espaço entre os ícones e o dock, um widget com o calendário do mês atual, o nome do mês e o ano em inglês e o dia de hoje em destaque.

#### Scenario: Mês atual
- **WHEN** a tela inicial é exibida
- **THEN** o widget mostra todos os dias do mês atual, em semanas de domingo a sábado
- **AND** o dia de hoje aparece em destaque, com `aria-current="date"`

#### Scenario: Virada do dia
- **WHEN** passa a meia-noite com a página aberta
- **THEN** o widget passa a destacar o novo dia e, se for o caso, o novo mês

#### Scenario: Telas baixas
- **WHEN** a altura da tela do aparelho é pequena
- **THEN** o widget fica mais compacto e não se sobrepõe aos ícones nem ao dock

#### Scenario: Leitores de tela
- **WHEN** um leitor de tela lê o widget
- **THEN** ele anuncia a data completa de hoje

