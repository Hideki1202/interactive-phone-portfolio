# Capacidade: app-files-resume (Arquivos/Notas)

## ADDED Requirements

### Requirement: Visualização do currículo em PDF
O sistema SHALL exibir o currículo em PDF dentro do app Arquivos, com rolagem.

#### Scenario: Abrir currículo
- **WHEN** o visitante abre o app Arquivos
- **THEN** o PDF de `public/cv/curriculo.pdf` é exibido

### Requirement: Download direto do currículo
O sistema SHALL oferecer botão de download do PDF com um único toque.

#### Scenario: Baixar CV
- **WHEN** o visitante toca em "Baixar CV"
- **THEN** o arquivo `curriculo.pdf` é baixado sem abrir outra página

#### Scenario: Caminho curto
- **WHEN** o visitante está na tela inicial
- **THEN** o download do CV é alcançado em no máximo 2 toques

### Requirement: Nota de soft skills
O sistema SHALL exibir uma nota com soft skills e diferenciais comportamentais em formato de texto simples.

#### Scenario: Ler nota
- **WHEN** o visitante abre a nota dentro do app Arquivos
- **THEN** a lista de soft skills e diferenciais é exibida
