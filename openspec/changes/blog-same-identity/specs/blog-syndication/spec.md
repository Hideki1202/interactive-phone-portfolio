# Spec Delta

## Purpose

Deixar os posts do blog identificáveis fora da página: títulos e descrições corretos na aba e em compartilhamentos, e um feed RSS para quem acompanha por leitor de feeds.

## ADDED Requirements

### Requirement: Título e descrição por tela
O título do documento e a meta `description` SHALL mudar conforme a tela: o post mostra "<título do post> · Matheus Hideki" e o seu resumo; a lista mostra "Blog · Matheus Hideki"; ao voltar ao portfólio, o título e a descrição originais voltam.

#### Scenario: Abrir um post
- **WHEN** o visitante abre `#/blog/<slug>`
- **THEN** a aba mostra "<título do post> · Matheus Hideki"
- **AND** a meta `description` passa a ser o resumo do post

#### Scenario: Voltar ao portfólio
- **WHEN** o visitante sai do blog para o portfólio
- **THEN** o título e a descrição voltam aos da página inicial

### Requirement: Feed RSS
O build SHALL gerar um `rss.xml` válido (RSS 2.0) na raiz publicada do site, com os posts publicados do mais novo ao mais antigo, cada um com título, link absoluto para `#/blog/<slug>`, data e resumo. Rascunhos SHALL ficar fora.

#### Scenario: Build de produção
- **WHEN** o site é gerado
- **THEN** `dist/rss.xml` existe, passa em um validador de RSS 2.0 e lista um item por post publicado

#### Scenario: Descoberta do feed
- **WHEN** um leitor de feeds lê o HTML da página
- **THEN** encontra um `<link rel="alternate" type="application/rss+xml">` apontando para o `rss.xml`
