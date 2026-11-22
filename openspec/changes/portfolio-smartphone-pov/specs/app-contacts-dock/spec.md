# Capacidade: app-contacts-dock (Contacts)

## ADDED Requirements

### Requirement: Abre no cartão de contato do autor
O app Contacts, aberto pelo dock, SHALL exibir direto o cartão de contato do próprio autor, com avatar, nome e cargo, em inglês.

#### Scenario: Abrir o Contacts
- **WHEN** o visitante toca no ícone do Contacts no dock
- **THEN** o cartão de contato do autor é exibido, sem tela de lista intermediária

### Requirement: Barra de ações abaixo do nome
O cartão SHALL exibir, logo abaixo do nome e do cargo, uma barra de ícones de ação para e-mail, LinkedIn e GitHub.

#### Scenario: Ícone de e-mail
- **WHEN** o visitante toca em "mail"
- **THEN** o cliente de e-mail abre por um link `mailto:` com o endereço de contato e um assunto padrão

#### Scenario: Ícones de LinkedIn e GitHub
- **WHEN** o visitante toca em "linkedin" ou "github"
- **THEN** o perfil correspondente abre em uma nova aba com `rel="noopener noreferrer"`

### Requirement: Cartões de informação
O cartão SHALL exibir o e-mail, o LinkedIn e o GitHub como cartões com rótulo e valor clicáveis, uma seção "Notes" e um link "Send Message" que abre o e-mail.

#### Scenario: Link "Send Message"
- **WHEN** o visitante toca em "Send Message"
- **THEN** o cliente de e-mail abre por um link `mailto:`

### Requirement: Contato apenas por mailto
O sistema SHALL oferecer contato somente por links, incluindo `mailto:`, sem formulário nem serviço de terceiros.

#### Scenario: Sem formulário
- **WHEN** o cartão de contato é exibido
- **THEN** não há campos de digitação nem envio de dados a serviços externos

### Requirement: E-mail fora do repositório
O endereço de e-mail e o link do GitHub SHALL vir de variáveis de ambiente de build, de modo que o e-mail real não fique versionado no repositório.

#### Scenario: Variáveis ausentes
- **WHEN** as variáveis de ambiente não estão definidas
- **THEN** o cartão exibe valores de exemplo em vez de falhar

### Requirement: Voltar para a home
O botão "Home" e os gestos de voltar SHALL levar o visitante à tela inicial.

#### Scenario: Voltar
- **WHEN** o visitante aciona "Home" ou o gesto de voltar no Contacts
- **THEN** a tela inicial é exibida
