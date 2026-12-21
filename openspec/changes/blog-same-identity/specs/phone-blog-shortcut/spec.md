# Spec Delta

## Purpose

Ligar o celular interativo ao blog, para que quem explora os apps descubra os textos recentes sem sair da metáfora do aparelho.

## ADDED Requirements

### Requirement: Nota com os posts recentes
O app Files do celular SHALL ter uma nota "Blog" que, aberta no Notes, lista os três posts publicados mais recentes com título e data, e um link "All posts".

#### Scenario: Abrir a nota
- **WHEN** o visitante abre a nota "Blog" no Files
- **THEN** o Notes mostra os três posts mais recentes, do mais novo ao mais antigo, e o link "All posts"

#### Scenario: Menos de três posts
- **WHEN** existem só um ou dois posts publicados
- **THEN** a nota lista apenas esses posts

### Requirement: Abrir o post a partir do celular
Tocar em um post da nota SHALL abrir `#/blog/<slug>` na página, fora do celular, e tocar em "All posts" SHALL abrir `#/blog`.

#### Scenario: Tocar em um post
- **WHEN** o visitante toca no título de um post na nota
- **THEN** a página muda para a leitura desse post, no topo

#### Scenario: Celular real
- **WHEN** o portfólio é aberto em um celular de verdade e o visitante toca em um post na nota
- **THEN** a leitura do post abre ocupando a tela, com o link de volta ao blog
