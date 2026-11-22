# Capacidade: app-projects-tiktok (ProjTok)

## ADDED Requirements

### Requirement: Feed vertical de projetos com snap scroll
O sistema SHALL apresentar cada projeto como um card em tela cheia dentro de um feed vertical com snap scroll.

#### Scenario: Navegação entre projetos
- **WHEN** o visitante rola verticalmente
- **THEN** o feed se alinha ao próximo projeto completo
- **AND** a animação do fundo corre somente no projeto visível

### Requirement: Conteúdo mínimo de cada projeto
Cada card SHALL conter uma imagem de capa (ou, sem imagem, um fundo em gradiente com animação), o resumo do problema resolvido, tags de tecnologia e links para repositório e/ou projeto ao vivo, quando existirem.

#### Scenario: Projeto com link ao vivo
- **WHEN** um projeto possui `liveUrl` definido
- **THEN** o card exibe o botão "Live" com o link
- **AND** o link abre em nova aba com `rel="noopener noreferrer"`

#### Scenario: Projeto sem link
- **WHEN** um projeto não possui `repoUrl` ou `liveUrl`
- **THEN** o botão correspondente não é exibido

### Requirement: Imagem de capa do projeto
Quando um projeto tem imagem, o card SHALL exibi-la cobrindo toda a área do card, com texto alternativo, e SHALL escurecer a base da imagem para manter a legenda legível.

#### Scenario: Projeto com imagem
- **WHEN** um projeto possui `image` definida
- **THEN** a imagem preenche o card sem distorção
- **AND** a legenda e as tags continuam legíveis sobre a imagem

#### Scenario: Carregamento
- **WHEN** o ProjTok é aberto
- **THEN** a imagem do primeiro card carrega imediatamente
- **AND** as imagens dos demais cards carregam sob demanda

#### Scenario: Imagem que não carrega
- **WHEN** o arquivo da imagem falha ao carregar
- **THEN** o card volta a exibir o fundo em gradiente com a animação em CSS

### Requirement: Respeita movimento reduzido
O sistema SHALL respeitar `prefers-reduced-motion` desativando a animação do fundo dos cards.

#### Scenario: Usuário prefere menos movimento
- **WHEN** `prefers-reduced-motion` está ativo
- **THEN** as formas do fundo ficam paradas
