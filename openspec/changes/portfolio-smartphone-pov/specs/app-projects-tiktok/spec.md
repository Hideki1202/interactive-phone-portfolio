# Capacidade: app-projects-tiktok (ProjTok)

## ADDED Requirements

### Requirement: Feed vertical de projetos com snap scroll
O sistema SHALL apresentar cada projeto como um card em tela cheia dentro de um feed vertical com snap scroll.

#### Scenario: Navegação entre projetos
- **WHEN** o visitante rola verticalmente
- **THEN** o feed se alinha ao próximo projeto completo
- **AND** apenas o vídeo ou animação do projeto visível é reproduzido

### Requirement: Conteúdo mínimo de cada projeto
Cada card SHALL conter demonstração em vídeo curto ou protótipo animado, resumo do problema resolvido, tags de tecnologia e links para repositório e/ou projeto ao vivo.

#### Scenario: Projeto com link ao vivo
- **WHEN** um projeto possui `liveUrl` definido
- **THEN** o card exibe o botão "Ver ao vivo" com o link
- **AND** o link abre em nova aba com `rel="noopener noreferrer"`

#### Scenario: Projeto sem vídeo
- **WHEN** um projeto não possui mídia em vídeo
- **THEN** o card exibe uma imagem de capa com o mesmo layout

### Requirement: Carregamento sem espera
Vídeos SHALL carregar com `preload="metadata"` e `poster` para exibir imediatamente um quadro de capa.

#### Scenario: Primeira abertura
- **WHEN** o ProjTok é aberto
- **THEN** o primeiro card aparece com o poster antes do vídeo começar a tocar

### Requirement: Estado de reprodução acessível
O sistema SHALL oferecer controle de mudo e pausa e respeitar `prefers-reduced-motion` desativando reprodução automática.

#### Scenario: Usuário prefere menos movimento
- **WHEN** `prefers-reduced-motion` está ativo
- **THEN** o vídeo não inicia automaticamente e exibe o botão de reproduzir

### Requirement: Reprodução de vídeo de demonstração
Quando um projeto tem vídeo, o card SHALL reproduzi-lo em loop, mudo e sem controles nativos, somente enquanto o card está visível; ao sair do card o vídeo SHALL pausar e voltar ao início.

#### Scenario: Card visível
- **WHEN** o card de um projeto com vídeo fica visível
- **THEN** o vídeo começa a tocar mudo e em loop
- **AND** os vídeos dos demais cards permanecem pausados

#### Scenario: Sair do card
- **WHEN** o visitante rola para outro projeto
- **THEN** o vídeo anterior pausa e volta ao início

#### Scenario: Pausar e retomar
- **WHEN** o visitante toca no vídeo
- **THEN** o vídeo pausa e exibe o ícone de play
- **WHEN** toca de novo
- **THEN** o vídeo retoma

#### Scenario: Som
- **WHEN** o visitante toca no botão de som do card
- **THEN** o som dos vídeos é ligado ou desligado
- **AND** o estado do botão informa se o som está ligado

#### Scenario: Vídeo que não carrega
- **WHEN** o arquivo de vídeo falha ao carregar
- **THEN** o card volta a exibir o fundo em gradiente com a demonstração animada
