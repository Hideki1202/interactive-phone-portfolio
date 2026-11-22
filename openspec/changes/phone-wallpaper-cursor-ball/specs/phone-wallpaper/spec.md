# Spec Delta

## Purpose

Dar identidade visual à tela do aparelho com um fundo autoral, legível e sem depender de imagens de terceiros, mantendo o contraste dos ícones e do dock.

## ADDED Requirements

### Requirement: Wallpaper na tela do aparelho
O sistema SHALL exibir um wallpaper como fundo da tela do aparelho, por trás de ícones, conteúdo dos apps e dock.

#### Scenario: Tela inicial com wallpaper
- **WHEN** a tela inicial é exibida
- **THEN** o wallpaper preenche toda a área da tela do aparelho

#### Scenario: App aberto com wallpaper
- **WHEN** um app é aberto
- **THEN** o wallpaper continua visível atrás do conteúdo do app, ou o app usa fundo opaco sobre ele

### Requirement: Wallpaper autoral
O wallpaper SHALL ser criado pelo próprio projeto, em SVG ou CSS, sem usar imagens de terceiros.

#### Scenario: Origem do wallpaper
- **WHEN** o projeto é revisado antes da publicação
- **THEN** o wallpaper não contém imagem de terceiros nem logotipo de marca

### Requirement: Adaptação ao tamanho da tela
O wallpaper SHALL se adaptar à proporção e ao tamanho da tela do aparelho sem distorção e sem rolagem.

#### Scenario: Tamanhos de tela
- **WHEN** a tela do aparelho tem 375 px, 768 px ou 1440 px de largura
- **THEN** o wallpaper cobre a tela inteira sem barras de rolagem e sem corte visível das formas principais

### Requirement: Legibilidade sobre o wallpaper
Ícones, rótulos da barra de status e dock SHALL manter contraste WCAG AA sobre o wallpaper.

#### Scenario: Leitura dos rótulos
- **WHEN** os rótulos dos ícones são exibidos sobre o wallpaper
- **THEN** o contraste entre texto e fundo atende WCAG AA
