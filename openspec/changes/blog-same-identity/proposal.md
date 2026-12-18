# Proposal

## Why

O portfólio mostra quem eu sou e o que já fiz, mas não tem espaço para textos mais longos: estudos de caso, aprendizados e notas técnicas. Um blog dentro do próprio site, com a mesma identidade visual, dá esse espaço sem criar um segundo site para manter e reforça a marca que a página já tem.

## What Changes

- Adicionar uma página de blog em `#/blog`, com um post em destaque, uma grade de cartões e um filtro por tag.
- Adicionar uma página de leitura por post em `#/blog/<slug>`, com coluna de leitura, sumário nas telas largas, blocos de código com realce, links para o post anterior e o próximo e o cartão de contato no fim.
- Escrever os posts em Markdown dentro do repositório, um arquivo por post com cabeçalho (título, data, resumo, tags, capa opcional). Os posts e a interface do blog ficam em inglês, como o resto do site.
- Reaproveitar a identidade da página: tokens de cor e tipografia, tema claro/escuro salvo, navbar em pílula, fundos de grade, brilho e pontos, cartões e animação de entrada. Nenhuma cor nova.
- Adicionar o item "Blog" à navbar e, dentro do blog, um caminho de volta ao portfólio.
- Atualizar o título e a descrição da aba por post e gerar um `rss.xml` no build.
- No celular, mostrar os posts mais recentes como uma nota no app Files/Notes, que abre o post na página.
- Fora do escopo: comentários, busca de texto, posts em português, newsletter e pré-renderização de páginas estáticas por post (fica registrada como evolução em design.md).

## Capabilities

### New Capabilities

- `blog`: lista de posts, leitura de um post, rotas do blog, navegação entre blog e portfólio, e a identidade visual compartilhada com a página.
- `blog-syndication`: metadados da aba por post e o feed RSS gerado no build.
- `phone-blog-shortcut`: acesso aos posts recentes a partir do celular interativo.

### Modified Capabilities

Nenhuma: as specs principais ainda estão vazias. Ao aplicar, conferir a change `conventional-intro-page`, cuja navbar ganha o item "Blog".

## Impact

- Código: novas telas em `src/page/` (lista e post), novas rotas em `route.ts`, item novo em `SiteNav.tsx`, ajuste de `App.tsx` para escolher a visão, estilos novos em `page.css` que só usam os tokens existentes, e uma nota nova em `apps/files`.
- Conteúdo: nova pasta `src/content/posts/` com dois posts de exemplo.
- Dependências: uma biblioteca de Markdown e uma de realce de código, ambas usadas só no build quando possível.
- Build e deploy: o build passa a gerar `rss.xml`; o workflow do GitHub Pages não muda.
