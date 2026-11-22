# Design: Portfólio Interativo em Formato POV de Smartphone

## Visão geral

O portfólio é uma single-page application estática. Um único estado global mantém o app ativo, a sub-tela atual (local aberto no Files, nota aberta) e o estado de cada app. Os dados de conteúdo ficam em arquivos locais versionados, separados dos componentes de interface, para que o conteúdo possa ser atualizado sem tocar no código.

Este documento descreve o que foi construído até agora (casca do aparelho e app Files) e o que ainda está planejado (demais apps, cena POV e publicação).

## Decisões

### 1. Stack

- **Vite + TypeScript + React 18**: build leve, saída estática e tipagem.
- **CSS puro em arquivos globais** (`src/shell/shell.css`, `src/apps/apps.css`) com variáveis CSS. CSS Modules e Framer Motion foram descartados: as transições e gestos são feitos com keyframes CSS e eventos de ponteiro, sem dependência extra.
- **Vitest** para testes unitários da lógica de estado e navegação.
- Hospedagem estática (ex.: GitHub Pages ou Netlify), sem servidor.

Motivo: manter o projeto simples para uma única pessoa e sem dependências além do necessário.

### 2. Estrutura de pastas

```
src/
  shell/          # PhoneShell, StatusBar, Dock, DockIcons, HomeScreen, AppHost,
                  # Gestures, Wallpaper, CursorBall
  apps/
    files/        # FilesApp (Browse e listagem) e filesData
    notes/        # NotesApp
    contacts/     # ContactsApp (cartão de contato)
    techzap/      # TechZapApp (lista, filtro e conversa)
    instame/      # InstaMeApp (perfil, destaques como stories, grade e post)
    projtok/      # ProjTokApp (feed vertical com snap scroll)
    browser/      # BrowserApp (favoritos)
    messages/     # MessagesApp (envio por mailto)
    music/        # MusicApp (prévia visual de playlist, sem áudio)
    PlaceholderApp.tsx   # usado pelos apps ainda não implementados
  state/          # appStore (reducer), apps (definição dos apps), navigation (hook)
public/
  cv/resume.pdf   # placeholder; substituir pelo currículo real
```

Ainda a criar: `scene/` (cena POV). Os apps `projtok`, `techzap`, `instame` e `contacts` já existem, com conteúdo de EXEMPLO em `content/` (`skills.ts`, `projects.ts`, `instagram.ts`, `contact.ts`) a ser substituído por conteúdo real.

### 3. Modelo de conteúdo (planejado)

| Entidade | Campos principais |
|---|---|
| `Project` | `id`, `title`, `problem`, `solution`, `image` (capa), `repoUrl`, `liveUrl`, `tags[]` |
| `Skill` | `id`, `name`, `category`, `summary`, `messages[]`, `photo` (símbolo da tecnologia) |
| `Highlight` | `id`, `label`, `cover`, `items[]` |
| `Post` | `id`, `image`, `caption`, `date`, `type` |
| `Profile` | `name`, `bio`, `currentRole`, `desiredRole`, `location` |
| `Contact` | `linkedin`, `github`, `email` |

No Files, o conteúdo já existe em `apps/files/filesData.ts`: locais, arquivos (`resume.pdf`, `wifi_password.txt`, `do_not_open.txt`) e o texto das notas. Todo o texto visível do Files e do Notes é em inglês.

### 4. Casca do aparelho

- **Apps instalados** são definidos em `state/apps.ts` com `placement`: `home` (grade da tela inicial), `dock` (dock inferior) ou `hidden` (só abre por link, como o Notes). A home tem ProjTok, TechZap, InstaMe e Files; o dock tem Contacts (telefone), Browser (bússola), Messages (balão) e Music (ondas de player). Os glifos SVG ficam em `shell/AppIcons.tsx`; ProjTok usa uma nota musical, TechZap um balão redondo, InstaMe uma câmera e Files uma pasta. Apps de fundo escuro deixam a barra de status e o indicador de home claros.
- **Dock somente na home.** Com um app aberto o dock não é renderizado, e o app ocupa a tela inteira.
- **Widget de calendário** (`shell/CalendarWidget.tsx`, lógica em `shell/calendar.ts`): fica no meio da tela inicial, em vidro translúcido, com o mês atual em semanas de domingo a sábado e o dia de hoje em círculo vermelho. A data é lida do relógio do dispositivo e atualizada sozinha na virada do dia. O `buildMonth` e o `msUntilMidnight` têm testes.
- **Barra de status**: hora real atualizada a cada minuto, indicadores de sinal, wifi e bateria (nível real via Battery API quando disponível, senão cheia) e ilha com a câmera frontal.
- **Wallpaper e bolinha**: descritos na change `phone-wallpaper-cursor-ball`.
- **Mobile real**: moldura, ilha e barra de status simulada ficam ocultas.
- **Largura estável**: o aparelho usa `min(100vw, var(--phone-width))`. Usar porcentagem dentro do grid centralizado fazia a largura encolher com o conteúdo.

### 5. Navegação, gestos e transições

- **Estado de navegação** no reducer: `activeApp`, `filesLocation`, `activeNote` e `motion` (tipo e fase da transição). O estado do Files é preservado ao ir ao Notes e voltar.
- **`backAction(state)`** define o "voltar um passo": Notes → Files, lista de arquivos → Browse, qualquer outro app → home. Na home não há ação.
- **`useNavigation()`** executa a navegação animada: marca a fase de saída, troca o estado no meio e marca a fase de entrada. Ignora novas navegações enquanto uma transição roda. Ações: `openApp`, `goHome`, `goBack`, `openNote`, `openLocation`.
- **Gestos** (`Gestures.tsx`), com eventos de ponteiro e `touch-action: none`: arrastar ≥ 48 px para cima a partir da barra inferior volta à home (um toque na barra também); arrastar ≥ 48 px para dentro a partir de uma borda lateral de 14 px volta um passo. A tecla Escape também volta um passo.
- **Transições** por keyframes CSS em `data-phase` e `data-kind` do `screen-content`: `open` (zoom), `home` (encolher), `push` (desliza para a esquerda e entra pela direita) e `back` (inverso). Saída de 180 ms e entrada de 260 ms. Com `prefers-reduced-motion`, todas viram fade, sem escala nem deslize.
- **Caminhos curtos**: o CV fica a 3 toques da home (Files → um local → `resume.pdf`); o Contacts fica a um toque na home, ou a um gesto de voltar mais um toque de dentro de qualquer app.

### 6. App Files e Notes

- **Browse** com busca, seção "Locations" (Cloud Drive, On My Phone, Shared Drive, Recently Deleted) e "Tags". Os nomes são genéricos para não usar marcas de terceiros.
- **Listagem única**: qualquer local abre a mesma lista de arquivos, com busca.
- **`resume.pdf`** baixa o arquivo por um link com `download` e o abre em nova aba (`window.open` com `noopener`). O caminho usa `import.meta.env.BASE_URL`.
- **Arquivos `.txt`** redirecionam ao Notes com a transição `push`. O Notes mostra o texto e, no `do_not_open.txt`, um link do LinkedIn que abre em nova aba com `rel="noopener noreferrer"`.
- PDFs são marcados como binários em `.gitattributes` para que a conversão de fim de linha não os corrompa.

### 7. Modos de exibição

- **Desktop** (`min-width: 768px` e `pointer: fine`): aparelho centralizado com moldura. A cena POV com a mão ainda está planejada, junto com o menu discreto "Versão resumida" e "Baixar CV".
- **Mobile** (`max-width: 767px` ou `pointer: coarse`): o aparelho ocupa a viewport (`100dvh`), sem moldura.
- A troca é feita por media queries, com o mesmo componente `PhoneShell`.

### 8. Performance e carregamento

- **Fotos em tudo**: `components/photos.tsx` tem o `PhotoFill` (foto que preenche um espaço, com conteúdo reserva se faltar ou falhar) e o `Avatar`. A foto de perfil é `PROFILE.photo` (em `content/contact.ts`) e vale para Contacts, Messages, ProjTok e InstaMe; o InstaMe ainda aceita `avatar` próprio. Skills (`photo`), capa da playlist (`cover`), favoritos do Browser (`photo`), capas dos destaques e o papel de parede (`content/wallpaper.ts`) também aceitam foto. Avatares e ícones são decorativos para leitores de tela, porque o nome aparece em texto ao lado.
- **Fotos no InstaMe**: o tipo `Photo` e o helper `mediaUrl` ficam em `content/media.ts`, compartilhados com o ProjTok. O perfil aceita `avatar`, cada destaque aceita `cover` e `image` por slide, e cada post aceita `images` (várias). A grade mostra a primeira foto como miniatura (com indicador de várias); o post usa o mesmo carrossel do ProjTok (`ProjectGallery`, em proporção 4:5), então fotos fora da proporção aparecem inteiras com fundo sólido; o slide de destaque usa a foto como fundo, com o texto em um painel escuro. Qualquer foto que falhe volta às iniciais, à inicial do destaque ou ao gradiente.
- **Ações e comentários no ProjTok**: o card tem uma coluna (`ProjectRail.tsx`) com perfil do autor (abre o Contacts por `switchApp`), curtir, comentários e salvar. Curtidas e salvos ficam no `localStorage` do visitante (`storedIds.ts`, com falha silenciosa se o armazenamento estiver bloqueado). A descrição fica limitada a duas linhas, com "Read more" que abre a seção de comentários (`CommentsScreen.tsx`), uma sub-tela com transição `push` cujo estado (`projtokComments`) fica no store; os comentários são os textos longos do autor em `project.comments` (cada um com título, texto e links opcionais), o primeiro fixado. Em telas baixas a coluna fica compacta.
- **Galeria no ProjTok** (`apps/projtok/ProjectGallery.tsx`): cada projeto tem `images: [{ src, alt, background? }]`, com os arquivos em `public/media/` (helper `mediaUrl`). Com mais de uma imagem, o card ganha botões de anterior e próxima (com volta ao início/fim), indicadores e atalho pelas setas do teclado. A função `chooseFit` (`imageFit.ts`) compara a proporção e o tamanho da imagem com o card: se servem, usa `cover`; se a imagem é menor, `scale-down` (inteira, sem ampliar); senão `contain` (inteira, ajustada). Fora do `cover`, o resto do card é um fundo sólido, com a cor definida por `background` ou tirada dos cantos da imagem. Imagens inteiras sobem um pouco (`object-position`), para ficar no espaço livre acima do painel da legenda. A legenda e os controles ficam em painéis escuros próprios, e a galeria começa abaixo da barra de status. A imagem do primeiro card carrega logo; as demais, sob demanda; se nenhuma carregar, o card volta ao gradiente com a animação CSS.
- Imagens com `loading="lazy"` no InstaMe.
- Conteúdo textual renderizado imediatamente, sem animação de digitação bloqueante.

### 9. Acessibilidade

- Ícones de app são `button` com `aria-label`; a barra inferior é um `role="button"` focável.
- Contraste mínimo WCAG AA, com rótulos sobre o wallpaper em fundo claro.
- `prefers-reduced-motion` troca as transições por fade.
- Teclado: Escape volta um passo; Tab percorre os apps.

### 10. Identidade visual

- Nomes e cores inspirados nos apps originais, mas com logotipos, ícones e tipografia próprios. Nenhum asset oficial é copiado.

### 11. App Contacts

- Abre direto no cartão de contato do autor (avatar com iniciais, nome, cargo), com uma barra de ícones abaixo do nome (mail, linkedin, github) e cartões de informação.
- Contato somente por links: `mailto:` com assunto padrão. Não há formulário nem serviço de terceiros.
- O e-mail e o GitHub vêm de `VITE_CONTACT_EMAIL` e `VITE_GITHUB_URL` (arquivo `.env.local`, ignorado pelo git), para que o e-mail real não fique no repositório. Sem as variáveis, aparecem valores de exemplo. Os demais textos ficam em `src/content/contact.ts`.

## Riscos

| Risco | Mitigação |
|---|---|
| Imagens pesadas atrasam a experiência | Imagens ~720x1280 abaixo de ~300 KB, carregamento sob demanda |
| Moldura POV ilegível em telas pequenas | Corte automático para o modo mobile e teste em viewports reais |
| Paródia de marca interpretada como cópia | Nomes, cores e ícones próprios; revisão antes do deploy |
| Gestos de borda atrapalharem cliques | Faixas laterais de só 14 px, menores que a margem do conteúdo |
| Conteúdo desatualizado | Conteúdo centralizado em arquivos de dados, com checklist em `tasks.md` |
| Currículo placeholder esquecido | Tarefa explícita para trocar `public/cv/resume.pdf` pelo real |
