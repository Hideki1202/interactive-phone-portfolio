# Spec Delta

## Purpose

Dar ao site uma apresentação convencional em volta do celular interativo: um hero que diz quem é o autor e leva ao celular, e um resumo comum com o essencial, acessível a quem não quiser explorar os apps.

## ADDED Requirements

### Requirement: Hero antes do celular
A página SHALL abrir com uma seção de apresentação que exibe o nome "Matheus Hideki" como título principal, o texto "Interactive Phone Portfolio", uma frase curta e os botões "Open the phone" e "Download resume", antes de qualquer parte do celular.

#### Scenario: Primeira tela
- **WHEN** a página é carregada em qualquer largura
- **THEN** o hero é a primeira seção, ocupando a primeira tela
- **AND** o celular só aparece ao descer

#### Scenario: Celular real
- **WHEN** a página é aberta em um dispositivo móvel real
- **THEN** o hero também vem antes do app, que ocupa a tela inteira ao ser alcançado

### Requirement: Botão que desce até o celular
O botão "Open the phone" SHALL levar o visitante ao celular com rolagem suave e SHALL funcionar também sem JavaScript, como um link âncora.

#### Scenario: Descer com rolagem suave
- **WHEN** o visitante aciona "Open the phone"
- **THEN** a página rola suavemente até a seção do celular, com o aparelho centralizado na tela
- **AND** o foco do teclado passa para o celular

#### Scenario: Movimento reduzido
- **WHEN** `prefers-reduced-motion` está ativo
- **THEN** a página vai até o celular sem animação de rolagem

#### Scenario: Teclado
- **WHEN** o visitante navega só com o teclado
- **THEN** o botão recebe foco visível e é acionado com Enter ou Espaço

### Requirement: Download do currículo
O botão "Download resume" SHALL baixar o currículo em PDF com um único acionamento.

#### Scenario: Baixar o currículo
- **WHEN** o visitante aciona "Download resume"
- **THEN** o arquivo `resume.pdf` é baixado

### Requirement: Resumo convencional depois do celular
Depois do celular, a página SHALL exibir seções de About, Experience, Projects, Skills e Contact, nessa ordem, com os dados mais importantes em formato de página comum.

#### Scenario: Conteúdo do resumo
- **WHEN** o visitante desce além do celular
- **THEN** About mostra a foto, o cargo e a bio
- **AND** Experience mostra cada experiência com organização, período e resumo
- **AND** Projects mostra cada projeto com imagem, descrição, tecnologias e links
- **AND** Skills mostra as tecnologias com seus símbolos
- **AND** Contact mostra LinkedIn, GitHub, e-mail e o botão de baixar o currículo

#### Scenario: Link de volta ao celular
- **WHEN** o visitante está no resumo
- **THEN** há um link visível para voltar ao celular

### Requirement: Fonte única de conteúdo
Os textos, imagens e links do resumo SHALL vir dos mesmos dados usados pelos apps do celular, para que as duas visões nunca divirjam.

#### Scenario: Alteração de conteúdo
- **WHEN** um dado é alterado em `src/content/`
- **THEN** a mudança aparece tanto no celular quanto no resumo

### Requirement: Legibilidade e contraste
Todo texto SHALL ter contraste de pelo menos 4,5:1 com o fundo (3:1 para texto de 24 px ou mais, ou em negrito grande), e bordas e ícones de interface SHALL ter pelo menos 3:1, nas aparências clara e escura.

#### Scenario: Aparência clara e escura
- **WHEN** o sistema do visitante usa a aparência clara ou a escura
- **THEN** a página segue a preferência do sistema, sem botão de troca próprio
- **AND** os contrastes mínimos valem nas duas

### Requirement: Tipografia e tamanhos
A página SHALL usar a fonte do sistema, com texto corrido de pelo menos 17 px, nenhum texto abaixo de 12 px e nenhum peso fino ou leve em texto pequeno, e SHALL permanecer legível quando o visitante aumenta o tamanho do texto em 200%.

#### Scenario: Texto ampliado
- **WHEN** o visitante aumenta o texto em 200%
- **THEN** o conteúdo se reorganiza sem cortes e sem rolagem horizontal

### Requirement: Alvos de toque
Todo controle interativo SHALL ter pelo menos 44 por 44 px, com pelo menos 12 px de espaço entre controles vizinhos.

#### Scenario: Botões do hero
- **WHEN** o hero é exibido em 375 px de largura
- **THEN** os dois botões têm pelo menos 44 px de altura e ficam separados por pelo menos 12 px

### Requirement: Movimento com propósito
A página SHALL usar movimento somente para orientar, com animações curtas e canceláveis, e SHALL ter no máximo um momento de destaque: a entrada do celular na tela. Com `prefers-reduced-motion`, SHALL não haver animações de escala, deslocamento ou rolagem.

#### Scenario: Entrada do celular
- **WHEN** o celular entra na tela e o movimento não está reduzido
- **THEN** ele aparece com uma transição breve de aproximação

### Requirement: Estrutura semântica
A página SHALL usar regiões semânticas (cabeçalho, conteúdo principal e seções com títulos em ordem), SHALL ter um único título de nível 1 e SHALL oferecer um link para pular direto ao celular.

#### Scenario: Leitor de tela
- **WHEN** um leitor de tela percorre a página
- **THEN** as seções são anunciadas por seus títulos, em ordem

### Requirement: Layout responsivo
O layout SHALL se adaptar ao espaço disponível, mantendo o mesmo conteúdo e as mesmas funções em qualquer largura, sem rolagem horizontal em 375 px, 768 px e 1440 px.

#### Scenario: Largura estreita
- **WHEN** a página é aberta em 375 px
- **THEN** as seções do resumo ficam em uma coluna e nada transborda para os lados
