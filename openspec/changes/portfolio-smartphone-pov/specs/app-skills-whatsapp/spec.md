# Capacidade: app-skills-whatsapp (TechZap)

## ADDED Requirements

### Requirement: Lista de contatos como tecnologias
O sistema SHALL listar cada tecnologia, linguagem ou ferramenta como um contato, com nome e categoria.

#### Scenario: Abrir a lista
- **WHEN** o TechZap é aberto
- **THEN** todas as skills são exibidas como contatos ordenados por nível de domínio

### Requirement: Filtro por categoria
O sistema SHALL permitir filtrar os contatos por categoria (Front-end, Back-end, Design).

#### Scenario: Filtrar por Back-end
- **WHEN** o visitante seleciona a categoria "Back-end"
- **THEN** somente as skills com categoria `backend` são exibidas
- **AND** a seleção "Todos" restaura a lista completa

#### Scenario: Categoria sem resultados
- **WHEN** a categoria selecionada não possui skills
- **THEN** a lista exibe a mensagem "Nenhuma skill nesta categoria"

### Requirement: Conversa objetiva sobre cada skill
Ao abrir um contato, o sistema SHALL exibir a conversa com o nível de domínio, como a ferramenta é usada no dia a dia e os projetos em que foi aplicada, com as mensagens visíveis imediatamente.

#### Scenario: Abrir conversa de uma skill
- **WHEN** o visitante abre o contato "TypeScript"
- **THEN** a conversa mostra o nível de domínio, o uso diário e os projetos relacionados
- **AND** cada projeto relacionado é um link para o card correspondente no ProjTok

### Requirement: Sem atraso de digitação
O sistema MUST NOT bloquear a leitura com animações de digitação; qualquer indicador de digitação SHALL ser opcional e não atrasar a exibição do texto.

#### Scenario: Leitura imediata
- **WHEN** a conversa é aberta
- **THEN** todas as mensagens já estão visíveis sem espera
