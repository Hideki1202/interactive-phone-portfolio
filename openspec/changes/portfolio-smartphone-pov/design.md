# Design: Portfólio Interativo em Formato POV de Smartphone

## Visão geral

O portfólio é uma single-page application estática. Um único estado global mantém o app ativo, a tela atual e o estado de cada app (filtros, posição do feed, chat aberto). Os dados de conteúdo ficam em arquivos locais versionados (JSON/Markdown), separados dos componentes de interface, para que o conteúdo possa ser atualizado sem tocar no código.

## Decisões

### 1. Stack

- **Vite + TypeScript + React**: build leve, saída estática e tipagem para os modelos de conteúdo (projetos, skills, destaques, publicações).
- **CSS com variáveis e CSS Modules**: controle fino de layout de moldura, tema claro/escuro e animações sem dependência de framework de UI.
- **Framer Motion** apenas para transições de tela e gestos (opcional; substituível por CSS se o bundle exigir).
- Hospedagem estática (ex.: GitHub Pages ou Netlify), sem servidor.

Motivo: o projeto precisa ser fácil de manter por uma única pessoa e demonstrar boas práticas de front-end moderno.

### 2. Estrutura de pastas

```
src/
  shell/          # PhoneShell, StatusBar, Dock, HomeScreen, AppHost
  apps/
    projtok/      # feed vertical com snap scroll
    techzap/      # lista de contatos, chat, filtros
    instame/      # perfil, destaques, grade e post
    contacts/     # links, e-mail, formulário
    files/        # visualizador de PDF e nota
  scene/          # cenário POV, mão e moldura (desktop)
  content/        # JSON/MD com projetos, skills, bio, soft skills
  state/          # store de app ativo e estado por app
public/
  cv/curriculo.pdf
  media/          # vídeos curtos, imagens e certificados
```

### 3. Modelo de conteúdo

| Entidade | Campos principais |
|---|---|
| `Project` | `id`, `title`, `problem`, `solution`, `media` (vídeo/animação), `repoUrl`, `liveUrl`, `tags[]` |
| `Skill` | `id`, `name`, `category` (`frontend`, `backend`, `design`, ...), `level` (1–5), `summary`, `dailyUse`, `projectIds[]` |
| `Highlight` | `id`, `label` (`Formação`, `Carreira`, `Setup`, `Hobbies`), `cover`, `items[]` |
| `Post` | `id`, `image`, `caption`, `date`, `type` (evento, certificado, bastidores, marco) |
| `Profile` | `name`, `bio`, `currentRole`, `desiredRole`, `location` |
| `Contact` | `linkedin`, `github`, `email`, `cvUrl` |

A conversa do TechZap é gerada a partir de `Skill` em formato de roteiro (sem efeito de digitação longo; ver `ux-guidelines`).

### 4. Navegação

- Tela inicial com ícones dos quatro apps + Arquivos.
- Dock fixo com Contatos sempre visível, a um toque de qualquer tela.
- Botão "voltar" de gesto/área inferior retorna à home. Estado de cada app é preservado ao sair (ex.: posição do feed).
- Caminho até o CV: no máximo 2 toques a partir da home (Arquivos → Baixar).

### 5. Modos de exibição

- **Desktop** (`min-width: 768px` e ponteiro fino): renderiza `scene/` com fundo e mão; o aparelho tem proporção fixa centralizada. Menu discreto fora do aparelho com "Versão resumida" e "Baixar CV".
- **Mobile** (`max-width: 767px` ou `pointer: coarse`): `scene/` não é montada; `PhoneShell` ocupa a viewport inteira (`100dvh`).
- A detecção é feita via `matchMedia` e a troca usa o mesmo componente `PhoneShell` para evitar duplicação de lógica.

### 6. Performance e carregamento

- Vídeos do ProjTok com `preload="metadata"`, `poster` obrigatório e `playsInline`; apenas o vídeo do slide ativo toca.
- Imagens com `loading="lazy"` no InstaMe; avatar e destaques pré-carregados.
- Conteúdo textual e chats renderizados imediatamente, sem animação de digitação bloqueante.

### 7. Acessibilidade

- Ícones de app são `button` com `aria-label`.
- Contraste mínimo WCAG AA nas duas temas.
- Respeitar `prefers-reduced-motion` desativando snap animado e transições de tela.
- Navegação por teclado no desktop (setas no ProjTok, Tab nos apps).

### 8. Identidade visual

- Nomes e cores inspirados nos apps originais, mas com logotipos, ícones e tipografia próprios. Nenhum asset oficial é copiado.

### 9. Formulário de contato

- Opção preferida: serviço de formulário sem backend (ex.: Formspree ou Web3Forms) com chave pública, configurada via variável de ambiente.
- Fallback: `mailto:` com assunto e corpo pré-preenchidos quando o serviço estiver indisponível.

## Riscos

| Risco | Mitigação |
|---|---|
| Vídeos pesados atrasam a experiência | Vídeos curtos (≤ 15 s, ≤ 3 MB), versões comprimidas e poster |
| Moldura POV ficar ilegível em telas pequenas | Corte automático para o modo mobile e teste em viewports reais |
| Paródia de marca ser interpretada como cópia | Nomes, cores e ícones próprios; revisão antes do deploy |
| Conteúdo de projetos ficar desatualizado | Conteúdo centralizado em `content/`, com checklist em `tasks.md` |
