# Capacidade: app-contacts-dock (Contatos)

## ADDED Requirements

### Requirement: Links diretos de contato
O sistema SHALL oferecer links para LinkedIn e GitHub, abrindo em nova aba.

#### Scenario: Abrir LinkedIn
- **WHEN** o visitante toca em "LinkedIn"
- **THEN** o perfil é aberto em nova aba com `rel="noopener noreferrer"`

### Requirement: E-mail com um clique
O sistema SHALL oferecer ação de e-mail que abre o cliente de e-mail com destinatário definido.

#### Scenario: Enviar e-mail
- **WHEN** o visitante toca em "E-mail"
- **THEN** é aberto um link `mailto:` com o endereço de contato

### Requirement: Formulário de contato rápido
O sistema SHALL oferecer formulário com nome, e-mail e mensagem, enviado por serviço externo sem backend próprio.

#### Scenario: Envio com sucesso
- **WHEN** o visitante preenche nome, e-mail válido e mensagem e envia
- **THEN** o sistema exibe confirmação de envio

#### Scenario: Falha no serviço
- **WHEN** o envio falha
- **THEN** o sistema exibe a mensagem de erro
- **AND** oferece a alternativa de enviar pelo cliente de e-mail (`mailto:`) com os campos preenchidos

#### Scenario: Validação
- **WHEN** o e-mail é inválido ou a mensagem está vazia
- **THEN** o envio não é feito e o campo com erro recebe foco

### Requirement: Dados pessoais mínimos
O formulário SHALL coletar somente nome, e-mail e mensagem, sem campos opcionais de dados pessoais.

#### Scenario: Campos do formulário
- **WHEN** o formulário é exibido
- **THEN** somente os três campos definidos são apresentados
