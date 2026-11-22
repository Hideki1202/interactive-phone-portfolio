# Capacidade: phone-shell

## ADDED Requirements

### Requirement: Casca de smartphone com tela inicial
O sistema SHALL exibir uma tela de smartphone com barra de status, tela inicial com ícones dos apps e dock inferior fixo.

#### Scenario: Visitante abre o portfólio
- **WHEN** a página é carregada
- **THEN** a tela inicial é exibida com os ícones ProjTok, TechZap, InstaMe e Arquivos
- **AND** o dock inferior mostra o acesso a Contatos

### Requirement: Abertura e fechamento de apps
O sistema SHALL abrir um app ao tocar em seu ícone e retornar à tela inicial pelo botão de voltar.

#### Scenario: Abrir e voltar
- **WHEN** o visitante toca no ícone de um app
- **THEN** o app ocupa a área de tela com transição
- **WHEN** o visitante aciona o botão de voltar
- **THEN** a tela inicial é exibida novamente

### Requirement: Preservação de estado entre telas
O sistema SHALL manter o estado de cada app (posição do feed, filtro ativo, conversa aberta) ao sair e retornar.

#### Scenario: Retorno ao feed
- **WHEN** o visitante rola até o 5º projeto no ProjTok e volta à home
- **AND** reabre o ProjTok
- **THEN** o feed continua no 5º projeto

### Requirement: Acesso ao contato a partir de qualquer tela
O dock inferior SHALL permanecer visível e acessível a partir de qualquer app.

#### Scenario: Contato durante a navegação
- **WHEN** o visitante está dentro do TechZap
- **THEN** o ícone de Contatos no dock pode ser acionado com um toque
