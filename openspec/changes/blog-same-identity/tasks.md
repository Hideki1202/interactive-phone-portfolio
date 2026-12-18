# Tasks

## 1. Conteúdo e build dos posts

- [x] 1.1 Adicionar `gray-matter`, `marked` e `shiki` como dependências de desenvolvimento. Verificar: `npm ci` e `npm run build` passam.
- [x] 1.2 Criar o plugin Vite que transforma `src/content/posts/*.md` em `{ meta, html, headings, readingMinutes }`, com `id` nos subtítulos, `target="_blank" rel="noopener noreferrer"` nos links externos e realce com as paletas clara e escura. Verificar: teste no vitest com um Markdown de exemplo cobrindo frontmatter, subtítulos, link externo, link interno e bloco de código.
- [x] 1.3 Criar `src/content/blog.ts` com `listPosts`, `findPost`, `adjacent` e `tagsOf`, metadados por glob eager e corpo por glob lazy, escondendo rascunhos em produção. Verificar: testes de ordenação por data, rascunho em produção e em dev, slug inexistente e anterior/próximo nas pontas.
- [x] 1.4 Escrever dois posts de exemplo em inglês, um com três subtítulos e código, outro curto. Verificar: ambos aparecem em `listPosts()` no teste e `npm run build` passa.

## 2. Rotas

- [x] 2.1 Fazer `route.ts` devolver a visão (`home`, `project`, `blog-list` com tag opcional, `blog-post` com slug) e manter `projectIdFromHash` funcionando. Verificar: testes em `route.test.ts` para `#/blog`, `#/blog?tag=react`, `#/blog/<slug>`, `#/projects/<id>`, `#projects` e hash vazio.
- [x] 2.2 Ajustar `App.tsx` para escolher a tela pela visão, carregar as telas do blog com `React.lazy`, ir ao topo ao trocar de visão e manter a rolagem até a seção para âncoras. Verificar: no navegador, ir de `#/blog/<slug>` para `#projects` abre o portfólio na seção Projects; `vite build` mostra o blog em chunk separado.

## 3. Lista de posts

- [x] 3.1 Extrair o visual do controle segmentado da navbar para uma classe `.segmented` compartilhada, sem mudar a navbar. Verificar: captura da navbar antes e depois igual nos dois temas.
- [x] 3.2 Criar `BlogList` com cabeçalho sobre grade e brilho, post em destaque e grade de cartões (título, data, tempo de leitura, resumo, tags) com `data-animate`, e a mensagem de blog vazio. Verificar: capturas em 375, 768 e 1440 px mostram 1, 2 e 3 colunas sem rolagem horizontal, nos dois temas.
- [x] 3.3 Adicionar o filtro por tag ligado a `#/blog?tag=<tag>`, voltando a "All" para tag inexistente. Verificar: no navegador, escolher uma tag filtra a lista e atualiza a URL; abrir a URL com a tag reproduz o filtro; testar com uma tag inválida.

## 4. Leitura do post

- [x] 4.1 Criar `BlogPost` no molde de `ProjectPage`: voltar ao blog, `h1` com o título, data, tempo de leitura, tags, capa, corpo em `.prose` com até 68ch e "Post not found" para slug desconhecido. Verificar: no navegador, um único `h1` por página e o slug inválido mostra a mensagem.
- [x] 4.2 Estilizar `.prose` (títulos, listas, citações, imagens, código com rolagem própria) e as cores do realce por `data-theme`. Verificar: estender `tokens.test.ts` para checar contraste ≥ 4,5:1 das cores de texto do realce nos dois temas.
- [x] 4.3 Criar o sumário: no início do post em telas estreitas e fixo ao lado a partir de 1100 px, destacando a seção atual, e oculto com menos de dois subtítulos. Verificar: no navegador em 1440 px o destaque acompanha a rolagem; o post curto não mostra sumário.
- [x] 4.4 Adicionar anterior/próximo e o cartão de contato no fim do post. Verificar: no post mais antigo só aparece "next" e o formulário de contato funciona como no portfólio.

## 5. Navegação, tema e metadados

- [ ] 5.1 Adicionar "Blog" à `SiteNav`, com `aria-current` nas rotas do blog e itens de seção levando de volta ao portfólio. Verificar: no navegador, "Blog" fica destacado na lista e no post, e o tema escolhido vale nas duas visões.
- [ ] 5.2 Criar `useDocumentMeta` e usá-lo na lista e no post; adicionar a meta `description` padrão em `index.html`. Verificar: teste do hook (aplica e restaura) e conferência da aba no navegador.
- [ ] 5.3 Gerar `rss.xml` no build a partir de `SITE_URL`, sem rascunhos, e adicionar o `<link rel="alternate">` e a variável `SITE_URL` no workflow de deploy. Verificar: teste que valida a estrutura RSS 2.0 do feed gerado e `dist/rss.xml` presente após `npm run build`.

## 6. Atalho no celular

- [ ] 6.1 Adicionar `blog.txt` ao Files e o campo `links` às notas, montando a nota "Blog" com os três posts mais recentes e "All posts". Verificar: teste dos dados da nota com um, dois e quatro posts.
- [ ] 6.2 Fazer o Notes tratar links internos (`#/...`) trocando o hash sem abrir nova aba. Verificar: no navegador, tocar em um post da nota abre a leitura no topo; em 375 px, o post ocupa a tela com o link de volta.

## 7. Integração

- [ ] 7.1 Conferir o fluxo completo em 375, 768 e 1440 px nos dois temas e com movimento reduzido: portfólio → Blog → filtro → post → próximo → Projects, e celular → nota → post. Verificar: `npm test` e `npm run build` passam e o tamanho do chunk principal fica no máximo 5% acima do atual.

## Workflow follow-up

- Arquivar a change depois da revisão, com `openspec archive blog-same-identity`.
- Evolução registrada em design.md: pré-renderizar `blog/<slug>/index.html` para SEO e Open Graph.
