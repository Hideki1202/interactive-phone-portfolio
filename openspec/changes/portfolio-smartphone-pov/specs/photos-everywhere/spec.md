# Capacidade: photos-everywhere

## Purpose

Permitir que qualquer lugar do celular que hoje mostra iniciais, letras ou gradientes aceite uma foto, com conteúdo reserva quando a foto não existir ou não carregar.

## ADDED Requirements

### Requirement: Foto de perfil única
O sistema SHALL aceitar uma foto de perfil do autor e usá-la em todos os lugares em que o autor aparece: cartão do Contacts, conversa do Messages, ícone de perfil e comentários do ProjTok, e avatar do InstaMe; sem foto, SHALL mostrar as iniciais.

#### Scenario: Foto definida
- **WHEN** a foto de perfil está definida no conteúdo
- **THEN** ela aparece, redonda e sem distorção, em todos esses lugares

#### Scenario: Foto específica no InstaMe
- **WHEN** o perfil do InstaMe tem uma foto própria
- **THEN** o InstaMe usa essa foto e os demais lugares usam a foto de perfil única

### Requirement: Fotos opcionais em outros itens
O sistema SHALL aceitar uma foto opcional em cada skill do TechZap, na capa da playlist do Music, em cada favorito do Browser, na capa de cada destaque do InstaMe e como papel de parede da tela do aparelho.

#### Scenario: Item com foto
- **WHEN** um desses itens tem foto definida
- **THEN** a foto preenche o espaço do item

#### Scenario: Papel de parede em foto
- **WHEN** há uma foto de papel de parede
- **THEN** ela cobre toda a tela do aparelho, atrás dos ícones, sem distorção

### Requirement: Conteúdo reserva
Quando uma foto não existe ou o arquivo falha ao carregar, o sistema SHALL mostrar o conteúdo anterior: iniciais, letra, gradiente ou o wallpaper desenhado.

#### Scenario: Arquivo inexistente
- **WHEN** o arquivo de uma foto não carrega
- **THEN** o espaço volta às iniciais, à letra, ao gradiente ou ao wallpaper em SVG, sem imagem quebrada

### Requirement: Fotos decorativas
Fotos de avatar, ícone e capa que repetem um nome já exibido em texto SHALL ser tratadas como decorativas e ignoradas por leitores de tela.

#### Scenario: Avatar ao lado do nome
- **WHEN** um avatar com foto aparece junto do nome da pessoa
- **THEN** a imagem não é anunciada separadamente
