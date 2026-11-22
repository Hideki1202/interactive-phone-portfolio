# Spec Delta

## Purpose

Adicionar uma bolinha lúdica que segue o ponteiro do mouse dentro da tela do aparelho, com suavização leve, sem interferir na navegação nem em dispositivos de toque.

## ADDED Requirements

### Requirement: Bolinha seguindo o ponteiro
O sistema SHALL exibir uma bolinha que segue a posição do ponteiro do mouse dentro da tela do aparelho, com atraso suave.

#### Scenario: Movimento do ponteiro
- **WHEN** o visitante move o ponteiro dentro da tela do aparelho
- **THEN** a bolinha se desloca em direção ao ponteiro com suavização, sem saltos bruscos

#### Scenario: Ponteiro parado
- **WHEN** o ponteiro para de se mover
- **THEN** a bolinha converge para a posição do ponteiro e para de animar

### Requirement: Restrito à tela do aparelho
A bolinha SHALL aparecer somente dentro da área da tela do aparelho, nunca sobre a moldura ou fora dela.

#### Scenario: Ponteiro fora da tela
- **WHEN** o ponteiro sai da área da tela do aparelho
- **THEN** a bolinha fica oculta ou para na borda da tela

### Requirement: Não interfere na interação
A bolinha SHALL não capturar cliques nem bloquear botões, ícones ou o dock.

#### Scenario: Clique sobre um ícone
- **WHEN** o visitante clica em um ícone com a bolinha sobre ele
- **THEN** o clique chega ao ícone normalmente

### Requirement: Desligada em dispositivos de toque
A bolinha SHALL não ser exibida em dispositivos com ponteiro grosso (`pointer: coarse`).

#### Scenario: Acesso pelo celular
- **WHEN** o portfólio é aberto em um dispositivo com ponteiro grosso
- **THEN** a bolinha não é renderizada

### Requirement: Respeita movimento reduzido
Com movimento reduzido, a bolinha SHALL acompanhar o ponteiro sem atraso nem animação de suavização, em vez de desaparecer.

#### Scenario: Preferência de movimento reduzido
- **WHEN** `prefers-reduced-motion` está ativo
- **THEN** a bolinha continua visível e fica exatamente sob o ponteiro, sem interpolação

### Requirement: Cursor nativo oculto
Com ponteiro fino, o sistema SHALL ocultar o cursor nativo do sistema dentro da tela do aparelho, de modo que a bolinha seja o único indicador do ponteiro.

#### Scenario: Ponteiro sobre a tela
- **WHEN** o ponteiro está sobre a tela do aparelho, inclusive sobre botões e ícones
- **THEN** o cursor nativo não é exibido e a bolinha indica a posição

#### Scenario: Ponteiro fora da tela
- **WHEN** o ponteiro sai da tela do aparelho
- **THEN** o cursor nativo volta a ser exibido
