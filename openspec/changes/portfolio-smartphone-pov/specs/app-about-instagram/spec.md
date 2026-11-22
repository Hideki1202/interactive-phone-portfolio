# Capacidade: app-about-instagram (InstaMe)

## ADDED Requirements

### Requirement: Bio profissional
O sistema SHALL exibir no topo do perfil nome, bio resumida, cargo atual ou desejado e localização.

#### Scenario: Visualizar perfil
- **WHEN** o InstaMe é aberto
- **THEN** a bio mostra nome, resumo profissional, cargo atual/desejado e localização

### Requirement: Destaques por tema
O sistema SHALL exibir destaques fixos divididos em Education, Career e Setup, com o conteúdo do currículo: formação, prêmios e projetos acadêmicos; experiência profissional e projetos; e linguagens, frameworks, bancos de dados e ferramentas.

#### Scenario: Abrir destaque
- **WHEN** o visitante toca no destaque "Career"
- **THEN** os itens desse tema são exibidos em sequência

#### Scenario: Destaque sem itens
- **WHEN** um tema não possui itens cadastrados
- **THEN** o destaque não é exibido

### Requirement: Grade de publicações com história
O sistema SHALL exibir publicações em grade, cada uma com imagem, data e legenda que conta a história por trás do momento.

#### Scenario: Abrir publicação
- **WHEN** o visitante toca em uma foto da grade
- **THEN** a publicação é exibida com imagem em alta, data e legenda completa

#### Scenario: Tipos de publicação
- **WHEN** uma publicação é do tipo evento, certificado, bastidores, marco, lugares ou escola
- **THEN** o tipo aparece como rótulo visual na grade

### Requirement: Imagens sob demanda
As imagens da grade SHALL usar `loading="lazy"` e possuir texto alternativo.

#### Scenario: Rolagem da grade
- **WHEN** imagens fora da área visível existem na grade
- **THEN** elas só são carregadas ao se aproximar da tela

### Requirement: Fotos no perfil e nos destaques
O sistema SHALL aceitar uma foto de perfil, uma foto de capa em cada destaque e uma foto de fundo em cada slide de destaque; sem foto, o sistema SHALL mostrar as iniciais ou o gradiente.

#### Scenario: Foto de perfil
- **WHEN** o perfil tem uma foto definida
- **THEN** a foto aparece, redonda, no lugar das iniciais

#### Scenario: Capa de destaque
- **WHEN** um destaque tem foto de capa
- **THEN** a capa redonda mostra a foto em vez da inicial

#### Scenario: Slide com foto
- **WHEN** o slide de um destaque tem foto
- **THEN** a foto cobre a tela do slide, com o título e o texto sobre um painel escuro
- **AND** um slide sem foto continua com o fundo em gradiente

#### Scenario: Foto que não carrega
- **WHEN** o arquivo de uma foto falha ao carregar
- **THEN** o espaço volta às iniciais, à inicial do destaque ou ao gradiente

### Requirement: Posts com uma ou várias fotos
Cada post SHALL poder ter uma ou mais fotos. A grade SHALL mostrar a primeira foto como miniatura quadrada, com um indicador quando houver mais de uma; ao abrir o post, as fotos SHALL aparecer em um carrossel com botões de anterior e próxima e indicadores de posição.

#### Scenario: Miniatura
- **WHEN** um post tem fotos
- **THEN** a grade mostra a primeira foto preenchendo a miniatura
- **AND** posts com mais de uma foto exibem o indicador de várias fotos

#### Scenario: Trocar de foto
- **WHEN** o visitante abre um post com várias fotos e toca em anterior ou próxima
- **THEN** a foto anterior ou a próxima é exibida, com volta ao início ou ao fim da lista

#### Scenario: Foto fora da proporção
- **WHEN** a foto não tem a proporção ou a resolução da área do post
- **THEN** ela aparece inteira, sem cortes, sobre um fundo sólido

#### Scenario: Post sem fotos
- **WHEN** o post não tem fotos, ou nenhuma carrega
- **THEN** o post mostra o gradiente com o tipo da publicação
