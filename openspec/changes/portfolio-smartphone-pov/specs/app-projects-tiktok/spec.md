# Capacidade: app-projects-tiktok (ProjTok)

## ADDED Requirements

### Requirement: Feed vertical de projetos com snap scroll
O sistema SHALL apresentar cada projeto como um card em tela cheia dentro de um feed vertical com snap scroll.

#### Scenario: Navegação entre projetos
- **WHEN** o visitante rola verticalmente
- **THEN** o feed se alinha ao próximo projeto completo
- **AND** a animação do fundo corre somente no projeto visível

### Requirement: Conteúdo mínimo de cada projeto
Cada card SHALL conter uma imagem de capa (ou, sem imagem, um fundo em gradiente com animação), o resumo do problema resolvido, tags de tecnologia e links para repositório e/ou projeto ao vivo, quando existirem.

#### Scenario: Projeto com link ao vivo
- **WHEN** um projeto possui `liveUrl` definido
- **THEN** o card exibe o botão "Live" com o link
- **AND** o link abre em nova aba com `rel="noopener noreferrer"`

#### Scenario: Projeto sem link
- **WHEN** um projeto não possui `repoUrl` ou `liveUrl`
- **THEN** o botão correspondente não é exibido

### Requirement: Várias imagens por projeto
Um projeto SHALL poder ter uma ou mais imagens no mesmo card; com mais de uma, o card SHALL exibir botões para voltar à imagem anterior e ir para a próxima, e indicadores da posição.

#### Scenario: Trocar de imagem
- **WHEN** o visitante toca em "Next image"
- **THEN** a próxima imagem do projeto é exibida
- **WHEN** toca em "Previous image"
- **THEN** a imagem anterior é exibida

#### Scenario: Fim da lista
- **WHEN** o visitante avança a partir da última imagem
- **THEN** o card volta à primeira imagem
- **AND** o mesmo vale para voltar a partir da primeira

#### Scenario: Teclado
- **WHEN** o card está visível e o visitante pressiona as setas esquerda ou direita
- **THEN** a imagem anterior ou a próxima é exibida

#### Scenario: Imagem única
- **WHEN** o projeto tem apenas uma imagem
- **THEN** os botões e os indicadores não são exibidos

### Requirement: Imagem inteira com fundo sólido
O sistema SHALL preencher o card com a imagem somente quando a proporção e a resolução forem adequadas; caso contrário SHALL exibi-la inteira, sem cortes, e completar o restante do card com um fundo sólido.

#### Scenario: Proporção e resolução adequadas
- **WHEN** a proporção da imagem difere até 20% da do card e a largura é de pelo menos 85% da do card
- **THEN** a imagem preenche todo o card

#### Scenario: Proporção diferente
- **WHEN** a imagem tem proporção muito diferente da do card, como uma tela de computador
- **THEN** a imagem aparece inteira, sem cortes
- **AND** o restante do card é completado com um fundo sólido

#### Scenario: Imagem pequena
- **WHEN** a imagem é menor que o card
- **THEN** a imagem aparece inteira no tamanho original, sem ampliar
- **AND** o restante do card é completado com um fundo sólido

#### Scenario: Cor do fundo sólido
- **WHEN** a imagem aparece inteira
- **THEN** o fundo usa a cor definida para a imagem ou, se não houver, a cor média dos cantos da imagem

### Requirement: Legibilidade sobre as imagens
O texto do projeto e os controles SHALL ficar sobre painéis escuros próprios, de modo que o fundo da imagem continue sólido e o texto legível em qualquer imagem.

#### Scenario: Imagem clara
- **WHEN** a imagem do card é clara
- **THEN** a legenda, a tag e os botões continuam legíveis

### Requirement: Carregamento das imagens
A imagem do primeiro card SHALL carregar imediatamente e as demais sob demanda; se nenhuma imagem de um projeto carregar, o card SHALL voltar ao fundo em gradiente com a animação em CSS.

#### Scenario: Falha total
- **WHEN** todas as imagens de um projeto falham ao carregar
- **THEN** o card exibe o gradiente com a animação em CSS

### Requirement: Ações do card
Cada card SHALL exibir uma coluna de ações com o perfil do autor, curtir, comentários e salvar; os botões "Code" e "Live" ficam na legenda, quando existirem.

#### Scenario: Curtir e salvar
- **WHEN** o visitante toca em curtir ou em salvar
- **THEN** o ícone muda de estado (coração preenchido, marcador preenchido) e o rótulo muda para "Liked" ou "Saved"
- **AND** a escolha é guardada no navegador do visitante e continua ao reabrir o app

#### Scenario: Perfil do autor
- **WHEN** o visitante toca no ícone de perfil
- **THEN** o app Contacts abre no cartão do autor

#### Scenario: Telas baixas
- **WHEN** a altura da tela é pequena
- **THEN** os ícones ficam menores e sem rótulos, sem encostar nos controles do topo

### Requirement: Read more e seção de comentários
A descrição do card SHALL aparecer limitada a duas linhas, com um link "Read more"; o link e o ícone de comentários SHALL abrir a seção de comentários do projeto, com os textos longos do autor como comentários, o primeiro fixado.

#### Scenario: Abrir os comentários
- **WHEN** o visitante toca em "Read more" ou no ícone de comentários
- **THEN** a seção de comentários abre com uma animação de deslizar
- **AND** exibe o nome do projeto, o número de comentários e cada texto do autor com o selo "Author"

#### Scenario: Links em um comentário
- **WHEN** um comentário tem links
- **THEN** os links aparecem abaixo do texto e abrem em uma nova aba com `rel="noopener noreferrer"`

#### Scenario: Voltar ao feed
- **WHEN** o visitante aciona voltar na seção de comentários
- **THEN** o feed volta no mesmo projeto em que estava

#### Scenario: Conversar sobre o projeto
- **WHEN** o visitante toca em "Want to talk about this project? Message me"
- **THEN** o cliente de e-mail abre por `mailto:` com o nome do projeto no corpo da mensagem

### Requirement: Respeita movimento reduzido
O sistema SHALL respeitar `prefers-reduced-motion` desativando a animação do fundo dos cards.

#### Scenario: Usuário prefere menos movimento
- **WHEN** `prefers-reduced-motion` está ativo
- **THEN** as formas do fundo ficam paradas
