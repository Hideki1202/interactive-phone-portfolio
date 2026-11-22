# Capacidade: app-skills-whatsapp (TechZap)

## ADDED Requirements

### Requirement: Lista de contatos como tecnologias
O sistema SHALL listar cada tecnologia, linguagem ou ferramenta como um contato, com nome e categoria.

#### Scenario: Abrir a lista
- **WHEN** o TechZap é aberto
- **THEN** todas as skills são exibidas como contatos, cada um com o símbolo da tecnologia como foto, o nome, uma frase curta e a categoria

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
Ao abrir um contato, o sistema SHALL exibir uma conversa específica sobre como o autor usa a tecnologia: onde a usou (projetos e experiência profissional), comportamentos e práticas relevantes e o que aprendeu, com todas as mensagens visíveis imediatamente. O sistema MUST NOT exibir níveis numéricos de domínio.

#### Scenario: Abrir conversa de uma skill
- **WHEN** o visitante abre o contato "TypeScript"
- **THEN** a conversa descreve o uso do TypeScript com Angular e NestJS, no TCC e nas aplicações internas

#### Scenario: Contatos separados por tecnologia
- **WHEN** a lista de skills é exibida
- **THEN** Angular, NestJS, FastAPI, Git, SDD e Figma aparecem como contatos próprios, cada um com sua conversa

#### Scenario: Símbolo da tecnologia
- **WHEN** um contato tem símbolo definido
- **THEN** o símbolo aparece como foto do contato na lista e no cabeçalho da conversa
- **AND** sem símbolo, aparece a inicial

### Requirement: Sem atraso de digitação
O sistema MUST NOT bloquear a leitura com animações de digitação; qualquer indicador de digitação SHALL ser opcional e não atrasar a exibição do texto.

#### Scenario: Leitura imediata
- **WHEN** a conversa é aberta
- **THEN** todas as mensagens já estão visíveis sem espera
