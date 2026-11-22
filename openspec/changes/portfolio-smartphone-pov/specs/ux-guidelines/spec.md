# Capacidade: ux-guidelines

## ADDED Requirements

### Requirement: Zero atrito de leitura
Mensagens de chat e vídeos SHALL carregar sem animações longas de espera antes de exibir informações importantes.

#### Scenario: Informação visível de imediato
- **WHEN** o visitante abre uma conversa ou um projeto
- **THEN** o conteúdo textual importante está visível sem aguardar animação

### Requirement: Identidade visual de paródia segura
Nomes, ícones e cores dos apps SHALL ser inspirados nos originais sem reproduzir logotipos, ícones ou marcas registradas de terceiros.

#### Scenario: Revisão de assets
- **WHEN** um novo asset visual é adicionado
- **THEN** ele é verificado como criação própria antes de ser publicado

### Requirement: Caminhos curtos para recrutadores
O currículo em PDF SHALL estar a no máximo 3 toques da tela inicial (Files, um local e `resume.pdf`), e o app Contacts a no máximo 2 gestos de qualquer app (voltar à home e tocar no ícone do dock).

#### Scenario: Chegar ao CV
- **WHEN** o visitante está na tela inicial
- **THEN** o CV pode ser baixado em até 3 toques
- **AND** o app Contacts abre com um toque no dock

### Requirement: Acessibilidade básica
Ícones interativos SHALL ter rótulo acessível, o foco SHALL ser visível e o contraste SHALL atender WCAG AA em ambos os temas.

#### Scenario: Navegação por teclado
- **WHEN** o visitante navega com Tab no desktop
- **THEN** cada app e botão recebe foco visível

#### Scenario: Movimento reduzido
- **WHEN** `prefers-reduced-motion` está ativo
- **THEN** transições e snap animado são desativados
