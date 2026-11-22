# Capacidade: app-about-instagram (InstaMe)

## ADDED Requirements

### Requirement: Bio profissional
O sistema SHALL exibir no topo do perfil nome, bio resumida, cargo atual ou desejado e localização.

#### Scenario: Visualizar perfil
- **WHEN** o InstaMe é aberto
- **THEN** a bio mostra nome, resumo profissional, cargo atual/desejado e localização

### Requirement: Destaques por tema
O sistema SHALL exibir destaques fixos divididos em Formação, Carreira, Setup e Hobbies.

#### Scenario: Abrir destaque
- **WHEN** o visitante toca no destaque "Carreira"
- **THEN** os itens desse tema são exibidos em sequência

#### Scenario: Destaque sem itens
- **WHEN** um tema não possui itens cadastrados
- **THEN** o destaque não é exibido

### Requirement: Grade de publicações com história
O sistema SHALL exibir publicações em grade, cada uma com imagem, data e legenda que conta a história por trás do momento.

#### Scenario: Abrir publicação
- **WHEN** o visitante toca em uma foto da grade
- **THEN** a publicação é exibida com imagem em alta, data e legenda completa

#### Scenario: Tipos de publicação
- **WHEN** uma publicação é do tipo evento, certificado, bastidores ou marco
- **THEN** o tipo aparece como rótulo visual na grade

### Requirement: Imagens sob demanda
As imagens da grade SHALL usar `loading="lazy"` e possuir texto alternativo.

#### Scenario: Rolagem da grade
- **WHEN** imagens fora da área visível existem na grade
- **THEN** elas só são carregadas ao se aproximar da tela
