# Capacidade: responsive-layout

## ADDED Requirements

### Requirement: Cena POV no desktop
Em telas desktop com ponteiro fino, o sistema SHALL exibir o cenário com fundo contextualizado e a mão segurando o smartphone, com o aparelho centralizado.

#### Scenario: Acesso pelo computador
- **WHEN** a viewport tem largura ≥ 768 px e o ponteiro é fino
- **THEN** a cena POV é renderizada com o aparelho centralizado

### Requirement: Atalho discreto fora do aparelho
No desktop, o sistema SHALL exibir um menu discreto fora do aparelho com as opções "Versão resumida" e "Baixar CV".

> Atendido pela change `conventional-intro-page`: o hero oferece "Download resume" e o resumo convencional fica abaixo do celular.

#### Scenario: Usar atalho
- **WHEN** o visitante aciona "Baixar CV" no menu
- **THEN** o download do PDF é iniciado

### Requirement: Modo imersivo no mobile
Em dispositivos móveis reais, o sistema SHALL ocultar a moldura da mão e do aparelho e ocupar 100% da viewport com a interface dos apps.

#### Scenario: Acesso pelo celular
- **WHEN** a viewport tem largura < 768 px ou o ponteiro é grosso
- **THEN** a moldura não é renderizada
- **AND** a interface ocupa 100% da altura visível (`100dvh`)

### Requirement: Sem rolagem horizontal
O sistema MUST NOT apresentar rolagem horizontal da página em viewports de 375 px, 768 px e 1440 px.

#### Scenario: Viewport estreita
- **WHEN** a página é aberta em 375 px de largura
- **THEN** não há barra de rolagem horizontal e a margem lateral mínima é de 16 px
