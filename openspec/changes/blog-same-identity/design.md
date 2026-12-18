# Design

## Context

O site é um SPA React + Vite publicado no GitHub Pages em `/<repositório>/`. A troca de visão já é feita por hash: `App.tsx` lê `location.hash`, `route.ts` reconhece `#/projects/<id>` e mostra `ProjectPage`; qualquer outro hash é âncora de seção. A identidade visual mora em `src/page/page.css` (tokens `--p-*` e `--t-*`, fundos `bg-grid`/`bg-glow`/`bg-dots`, cartões, `.tags`), o tema em `theme.ts` (`data-theme` no `<html>`, salvo no `localStorage`), a animação de entrada em `reveal.ts` (`data-animate`) e o contraste é verificado em `tokens.test.ts`. O celular abre notas de texto pelo Files (`FILES` + `NOTES` em `apps/files/filesData.ts`). Motivação: ver proposal.md.

## Goals / Non-Goals

**Goals:**
- Blog dentro do mesmo app, sem servidor nem CMS, com posts versionados no repositório.
- Reaproveitar componentes e classes existentes antes de criar novos; o CSS novo só referencia tokens.
- Manter o bundle inicial do portfólio praticamente igual: o código do blog só carrega ao abrir o blog.

**Non-Goals:**
- Pré-renderizar uma página HTML por post (ver Riscos).
- Editor visual, comentários, busca, i18n.

## Decisions

### 1. Rotas por hash, estendendo `route.ts`
`#/blog`, `#/blog?tag=<tag>` e `#/blog/<slug>`, ao lado de `#/projects/<id>`. `route.ts` passa a devolver uma visão tipada (`home | project | blog-list | blog-post`) em vez de só o id do projeto, e `App.tsx` escolhe a tela por ela.
- *Por quê:* mantém o padrão atual e funciona no GitHub Pages sem fallback de 404.
- *Alternativa:* rotas de caminho (`/blog/slug`) com React Router e o truque do `404.html`. Melhor para SEO, mas exige servidor ou pré-renderização; fica para depois.

### 2. Posts em Markdown com frontmatter, carregados por `import.meta.glob`
Arquivos em `src/content/posts/<slug>.md` com frontmatter `title`, `date` (ISO), `summary`, `tags`, `cover?`, `draft?`. O slug vem do nome do arquivo. Um módulo `content/blog.ts` expõe `listPosts()` (ordenado, sem rascunhos em produção), `findPost(slug)`, `adjacent(slug)` e `tagsOf(posts)`.
- A lista e os metadados vêm de um glob **eager** só do frontmatter (pequeno); o corpo de cada post vem de um glob **lazy**, carregado ao abrir o post.
- *Alternativa:* posts em TSX. Zero dependência, mas escrever texto longo em JSX é ruim e mistura conteúdo com código.

### 3. Markdown convertido no build por um plugin Vite próprio
Um plugin pequeno em `vite.config.ts` (ou `scripts/vite-plugin-posts.ts`) transforma `*.md` em módulos JS com `{ meta, html, headings, readingMinutes }`, usando `gray-matter` (frontmatter), `marked` (HTML) e `shiki` (realce). O realce gera as duas paletas (`github-light` e `github-dark`) como variáveis CSS, e `page.css` escolhe pelo `data-theme`.
- *Por quê:* nenhum parser de Markdown nem de realce vai para o navegador; o HTML sai pronto e o tempo de leitura e os subtítulos do sumário são calculados uma vez.
- *Alternativa:* `react-markdown` no cliente. Mais simples de ligar, mas aumenta o bundle e realça no navegador.
- O HTML vem só de arquivos do repositório, então não há entrada de terceiros; mesmo assim o plugin adiciona `target="_blank" rel="noopener noreferrer"` aos links externos e `id` aos subtítulos.

### 4. Telas e estilos
- `src/page/blog/BlogList.tsx`: cabeçalho com `bg-grid` + `bg-glow`, post em destaque, filtro por tag e grade de cartões. O filtro reaproveita o visual do `.site-nav__segment` (extraído para uma classe `.segmented` compartilhada).
- `src/page/blog/BlogPost.tsx`: segue o molde de `ProjectPage` (`.case`), com cabeçalho sobre `bg-dots`, corpo em `.prose` (largura `68ch`), sumário fixo em `@media (min-width: 1100px)` com `IntersectionObserver` (mesmo padrão de `useActiveSection`), anterior/próximo e o `ContactForm`/`.cta-card` existente.
- As telas entram por `React.lazy`, para o blog não pesar no portfólio.
- Cartões e blocos usam `data-animate`, então `useRevealOnScroll` e o movimento reduzido já funcionam; a `key` dele passa a ser a visão atual.

### 5. Navbar
`SiteNav` recebe a visão atual. Ganha o item "Blog" (`#/blog`, com `aria-current` nas rotas do blog). Fora da home, os itens de seção continuam apontando para `#<seção>`, que `App.tsx` já trata voltando para a home e rolando até a seção.

### 6. Metadados e RSS
- Um hook `useDocumentMeta(title, description)` atualiza `document.title` e a meta `description` e restaura os valores originais ao desmontar. `index.html` ganha a meta `description` padrão e o `<link rel="alternate" type="application/rss+xml">`.
- O mesmo plugin gera `rss.xml` no `generateBundle`, usando uma URL base de `SITE_URL` (variável de ambiente no workflow, com o valor do Pages). Sem `SITE_URL`, o build local gera o feed com links relativos e avisa no log.

### 7. Atalho no celular
`FILES` ganha `blog.txt`, e `NoteDefinition` ganha um campo opcional `links: { label, url }[]`. A nota "blog" é montada a partir de `listPosts().slice(0, 3)` mais "All posts". No Notes, links internos (começam com `#/`) não abrem nova aba: só mudam o hash, e `App.tsx` leva a página ao topo da nova visão, como já faz com projetos.

## Risks / Trade-offs

- [Hash routing é pouco indexado pelos buscadores; cada post não tem URL "real" para Open Graph] → Aceito nesta change. Evolução registrada: gerar `blog/<slug>/index.html` estático no build com as metas e um redirecionamento para `#/blog/<slug>`, sem mudar as specs de leitura.
- [`shiki` deixa o build mais lento] → Ele só roda nos `.md`; com poucos posts o impacto é de segundos. Se crescer, cachear por hash do arquivo.
- [Cores do realce fora dos tokens podem falhar no contraste] → Escolher temas com contraste AA e cobrir em teste, lendo as cores geradas para um post de exemplo.
- [Bundle] → telas e corpos dos posts carregados sob demanda; conferir o tamanho do chunk principal antes e depois no `vite build`.

## Migration Plan

Mudança só aditiva. O deploy continua pelo workflow atual, que só ganha a variável `SITE_URL`. Para voltar atrás, basta reverter os commits: nenhuma rota existente muda de significado.
