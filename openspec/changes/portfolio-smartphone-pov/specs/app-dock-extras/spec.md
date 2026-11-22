# Capacidade: app-dock-extras (Browser, Messages e Music)

## Purpose

Dar destino aos ícones clássicos do dock (navegador, mensagens e música) com apps simples e úteis para o visitante, sem backend nem áudio.

## ADDED Requirements

### Requirement: Browser com favoritos
O app Browser SHALL exibir uma página inicial "Start Page" com favoritos que levam ao LinkedIn, ao GitHub, ao repositório do projeto e ao currículo, abrindo em nova aba com `rel="noopener noreferrer"`.

#### Scenario: Abrir um favorito
- **WHEN** o visitante toca em um favorito
- **THEN** o destino abre em uma nova aba

### Requirement: Messages com envio por e-mail
O app Messages SHALL exibir uma conversa com o autor e um campo de mensagem; ao enviar, SHALL mostrar a mensagem como enviada e abrir o cliente de e-mail por `mailto:` com o texto no corpo.

#### Scenario: Enviar mensagem
- **WHEN** o visitante digita um texto e toca em "Send"
- **THEN** a mensagem aparece na conversa como enviada
- **AND** o cliente de e-mail abre com o texto no corpo da mensagem

#### Scenario: Mensagem vazia
- **WHEN** o campo está vazio ou só tem espaços
- **THEN** o botão "Send" fica desabilitado

### Requirement: Music como prévia visual
O app Music SHALL exibir uma playlist com player de play e pausa e barra de progresso, sem reproduzir áudio, e SHALL informar isso na tela.

#### Scenario: Tocar uma faixa
- **WHEN** o visitante toca em uma faixa
- **THEN** a faixa passa a ser a atual, o botão mostra "Pause" e a barra de progresso anima

#### Scenario: Pausar
- **WHEN** o visitante toca em "Pause"
- **THEN** o botão volta a mostrar "Play" e a barra para de animar

### Requirement: Ícones correspondentes
Os ícones SHALL corresponder ao que cada app lembra, sem logotipos de terceiros: ProjTok com uma nota musical, TechZap com um balão de conversa redondo com cantos arredondados, InstaMe com uma câmera, e, no dock, telefone, bússola, balão de mensagem retangular e ondas de player de streaming.

#### Scenario: Tela inicial e dock
- **WHEN** a tela inicial é exibida
- **THEN** a grade mostra ProjTok, TechZap, InstaMe e Files
- **AND** o dock mostra Contacts, Browser, Messages e Music
