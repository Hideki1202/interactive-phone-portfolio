# Spec Delta

## Purpose

Dar ao portfólio um blog com textos longos (estudos de caso, aprendizados, notas técnicas) que vive no mesmo site e segue a mesma identidade visual da página convencional.

## ADDED Requirements

### Requirement: Lista de posts
A rota `#/blog` SHALL mostrar todos os posts publicados, do mais novo para o mais antigo, com o mais recente em destaque e os demais em uma grade de cartões. Cada cartão SHALL exibir título, data, tempo estimado de leitura, resumo e tags.

#### Scenario: Abrir o blog
- **WHEN** o visitante abre `#/blog`
- **THEN** o post mais recente aparece em destaque no topo
- **AND** os demais aparecem em cartões, em ordem de data decrescente

#### Scenario: Grade responsiva
- **WHEN** a lista é vista em 375, 768 e 1440 px de largura
- **THEN** a grade mostra 1, 2 e 3 colunas, respectivamente, sem rolagem horizontal

#### Scenario: Blog sem posts
- **WHEN** não há nenhum post publicado
- **THEN** a página mostra uma mensagem de que ainda não há posts e um link de volta ao portfólio

### Requirement: Rascunhos ficam fora
Um post marcado como rascunho SHALL NOT aparecer na lista, nas páginas, no feed nem no celular no build de produção.

#### Scenario: Post em rascunho
- **WHEN** um post tem `draft: true` e o site é gerado para produção
- **THEN** o post não aparece em nenhum lugar e `#/blog/<slug>` dele mostra "Post not found"

### Requirement: Filtro por tag
A lista SHALL oferecer um controle segmentado com "All" e as tags existentes; escolher uma tag SHALL mostrar só os posts com ela, e a escolha SHALL ficar na URL (`#/blog?tag=<tag>`).

#### Scenario: Filtrar por tag
- **WHEN** o visitante escolhe a tag "react"
- **THEN** só os posts com "react" aparecem
- **AND** a URL passa a ser `#/blog?tag=react`, e abrir essa URL mostra o mesmo filtro

#### Scenario: Tag inexistente na URL
- **WHEN** a URL pede uma tag que nenhum post tem
- **THEN** a lista mostra todos os posts com "All" selecionado

### Requirement: Leitura de um post
A rota `#/blog/<slug>` SHALL mostrar o post com link de volta ao blog, título, data, tempo de leitura, tags, capa quando houver e o corpo em uma coluna de leitura de até cerca de 70 caracteres por linha.

#### Scenario: Abrir um post
- **WHEN** o visitante abre `#/blog/<slug>` de um post existente
- **THEN** a página começa no topo e mostra o cabeçalho e o corpo do post
- **AND** a página tem um único `h1`, que é o título do post

#### Scenario: Slug desconhecido
- **WHEN** o visitante abre `#/blog/<slug>` de um post que não existe
- **THEN** a página mostra "Post not found" e um link para o blog

### Requirement: Conteúdo do post
O corpo do post SHALL suportar títulos, parágrafos, listas, links, citações, imagens com texto alternativo e blocos de código com realce de sintaxe que respeita o tema claro ou escuro.

#### Scenario: Bloco de código
- **WHEN** um post contém um bloco de código com linguagem indicada
- **THEN** o código aparece com realce, rolagem horizontal própria e sem quebrar a coluna de leitura
- **AND** as cores do realce mudam com o tema e mantêm contraste mínimo de 4,5:1

#### Scenario: Links externos
- **WHEN** o corpo tem um link para outro site
- **THEN** o link abre em nova aba com `rel="noopener noreferrer"`

### Requirement: Sumário nas telas largas
Posts com dois ou mais subtítulos SHALL mostrar um sumário com links para cada subtítulo; em telas largas ele fica fixo ao lado do texto e destaca a seção atual, e em telas estreitas fica no início do post.

#### Scenario: Sumário na tela larga
- **WHEN** um post com três subtítulos é lido em 1440 px
- **THEN** o sumário aparece ao lado do texto e destaca o subtítulo que está na tela

#### Scenario: Post curto
- **WHEN** o post tem menos de dois subtítulos
- **THEN** nenhum sumário é exibido

### Requirement: Fim do post
O fim de cada post SHALL mostrar links para o post anterior e o próximo (quando existirem) e o cartão de contato do portfólio.

#### Scenario: Post mais antigo
- **WHEN** o visitante chega ao fim do post mais antigo
- **THEN** só aparece o link para o próximo post, seguido do cartão de contato

### Requirement: Navegação entre blog e portfólio
A navbar SHALL ter o item "Blog", destacado nas rotas do blog. Nas rotas do blog, os itens de seção da página SHALL levar de volta à seção correspondente do portfólio.

#### Scenario: Ir ao blog
- **WHEN** o visitante aciona "Blog" na navbar
- **THEN** a lista de posts abre no topo e "Blog" fica destacado

#### Scenario: Voltar ao portfólio
- **WHEN** o visitante está em um post e aciona "Projects" na navbar
- **THEN** o portfólio abre na seção Projects

### Requirement: Mesma identidade visual
As telas do blog SHALL usar só os tokens de cor e tipografia da página, o mesmo tema claro ou escuro salvo, e os mesmos padrões de fundo, cartões e animação de entrada, sem introduzir cores próprias.

#### Scenario: Tema compartilhado
- **WHEN** o visitante escolhe o tema escuro no portfólio e abre o blog
- **THEN** o blog já abre no tema escuro, e trocar o tema no blog vale também para o portfólio

#### Scenario: Contraste
- **WHEN** o texto e os controles do blog são medidos nos dois temas
- **THEN** o texto tem contraste mínimo de 4,5:1 e bordas e controles de 3:1

#### Scenario: Movimento reduzido
- **WHEN** o visitante pede movimento reduzido
- **THEN** os cartões e o post aparecem sem animação
