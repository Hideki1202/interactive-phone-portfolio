# Design

## Context

O site é um celular interativo (React, CSS puro, sem framework de UI). Esta change coloca uma página convencional em volta dele: hero antes, resumo depois. Os requisitos estão em `specs/intro-page/spec.md` e o motivo em `proposal.md`.

As regras de design vêm da skill `apple-design` (Human Interface Guidelines), usada no **modo de melhoria**. Como o alvo é uma página web, valem os princípios e as bases (acessibilidade, cor, tipografia, layout, movimento e marca), mas não as convenções de plataforma da Apple. Cada decisão abaixo cita a referência lida: `acessibilidade` = `accessibility.md`, `cor` = `color.md`, `tipografia` = `typography.md`, `layout` = `layout.md`, `movimento` = `motion.md`, `marca` = `branding.md`.

**Tese da página:** um site que se apresenta como uma página comum e depois entrega o celular. O que a página será lembrada por ter: o papel de parede do celular continua para fora do aparelho, como se a tela vazasse para a página.

## Goals / Non-goals

**Goals:**
- Hero que identifica o autor e leva ao celular em um toque.
- Resumo que entrega o essencial a quem não quer explorar os apps.
- Uma única fonte de conteúdo para a página e o celular.
- Acessível por padrão: contraste calculado, alvos de 44 px, teclado, movimento reduzido, aparência clara e escura.

**Non-goals:**
- A cena com a mão segurando o celular (tarefa 5.1 de `portfolio-smartphone-pov`).
- Roteador, várias páginas ou blog.
- Botão próprio de tema claro e escuro.
- Reescrever os textos dos apps.

## Decisions

### 1. Estrutura da página

Uma página só, com três regiões e âncoras. Sem roteador.

```
COMPACTO (375 px)                      REGULAR (1440 px)
+------------------+                   +--------------------------------------+
| HERO             |                   | HERO                                 |
| Matheus Hideki   |                   |  Matheus Hideki          (glass      |
| Interactive      |                   |  Interactive Phone        shapes     |
| Phone Portfolio  |                   |  Portfolio                bleeding    |
| frase curta      |                   |  frase curta              from the    |
| [Open the phone] |                   |  [Open the phone]         phone)      |
| [Download resume]|                   |  [Download resume]                   |
+------------------+                   +--------------------------------------+
| #phone           |                   | #phone                               |
| (app em tela     |                   |            +--------+                |
|  cheia, 100dvh)  |                   |            | phone  |  Summary v     |
| Summary v        |                   |            +--------+                |
+------------------+                   +--------------------------------------+
| About            |                   | About      | Experience              |
| Experience       |                   +------------+-------------------------+
| Projects (1 col) |                   | Projects (3 colunas)                 |
| Skills           |                   | Skills | Contact                     |
| Contact          |                   +--------------------------------------+
+------------------+
```

Fundamento: `layout › Visual hierarchy`: "Order content by relative importance" e "Use progressive disclosure". O hero vem primeiro, o celular segue, e o resumo fica abaixo como rede de segurança. A ordem de leitura é a ordem do código.

`layout › Adaptability`: "Determine layout based on size classes, not device type or orientation". Por isso o layout muda pela largura disponível (media queries de largura), não por detectar celular. As mesmas funções existem em qualquer largura.

### 2. Tokens de cor (aparências clara e escura)

Quatro cores com papéis. Todos os contrastes foram calculados (WCAG 2.x), não estimados.

| Papel | Claro | Escuro | Contraste (claro / escuro) |
|---|---|---|---|
| `surface` (fundo da página) | `#EEF3F8` | `#0B1220` | base |
| `raised` (cartões) | `#FFFFFF` | `#151E31` | base |
| `content` (texto principal) | `#0B1B2B` | `#EAF0F8` | 15,60 / 16,33 sobre `surface` |
| `content-secondary` | `#44566A` | `#A9B7CA` | 6,75 / 9,20 sobre `surface` |
| `accent` (ação primária e links) | `#1A4FB8` | `#7FB0FF` | 6,59 / 8,52 como texto sobre `surface` |
| rótulo do botão primário | `#FFFFFF` sobre `accent` | `#0B1220` sobre `accent` | 7,36 / 8,52 |
| `signal` (destaque de "hoje", status) | `#C62F35` | `#FF7A80` | 5,44 / 6,61 sobre `raised` |
| `border` (bordas e ícones) | `#7C8CA0` | `#5E6F86` | 3,08 / 3,65 sobre `surface` (meta: 3:1) |

Todo texto passa de 4,5:1 e as bordas passam de 3:1 (`acessibilidade › Vision`: tabela de contraste). A cor `accent` é usada só em ação primária e links; um significado por cor (`cor › Best practices`: "Avoid using the same color to mean different things"). A cor `signal` indica somente destaque de data e estado.

A paleta nasce do papel de parede do celular (azuis e verde-água) e do vermelho já usado para o dia de hoje no widget. Os tons verde-água do papel de parede aparecem só como decoração (formas de vidro), nunca como significado.

Aparências: `@media (prefers-color-scheme: dark)` troca os tokens. Não há botão próprio de tema (`cor › Best practices`: claro, escuro e contraste aumentado). Com `@media (prefers-contrast: more)`, `content-secondary` vira `content` e `border` escurece (claro) ou clareia (escuro).

### 3. Tipografia

Fonte do sistema (`system-ui`), a mesma do celular. Fundamento: `tipografia › Using system fonts` e `marca › Consider using a custom font`: fonte do sistema para o texto corrido, por legibilidade. A identidade fica no tamanho e no peso do título, não em uma fonte baixada.

| Papel | Tamanho | Peso | Entrelinha | Uso |
|---|---|---|---|---|
| `display` | 40 a 72 px (`clamp`) | 800 | 1,04 | nome no hero |
| `title` | 28 a 34 px | 700 | 1,15 | títulos de seção |
| `headline` | 20 px | 600 | 1,3 | cargos, nomes de projeto |
| `body` | 17 px | 400 | 1,5 | texto corrido |
| `secondary` | 15 px | 400 | 1,45 | datas, legendas longas |
| `caption` | 13 px | 500 | 1,4 | rótulos pequenos |

Regras (`tipografia › Ensuring legibility`): texto corrido de 17 px; nada abaixo de 12 px; sem pesos finos ou leves. Tamanhos em `rem`, para o texto crescer com a configuração do navegador, e o layout precisa sobreviver a 200% (`acessibilidade › Vision`: "enlarge text by at least 200 percent"). Em texto ampliado, colunas viram uma só e itens lado a lado empilham (`tipografia › Supporting Dynamic Type`).

### 4. Hero e botões

- Título de nível 1: "Matheus Hideki" (`display`). Abaixo, "Interactive Phone Portfolio" em `headline`, e uma frase curta em `body`, por exemplo: "I build mobile and web products. Explore my work the way you explore a phone."
- Botão primário "Open the phone": fundo `accent`, rótulo de alto contraste, altura mínima de 48 px. Botão secundário "Download resume": contorno com `border`, mesma altura.
- Alvos: pelo menos 44 por 44 px, com 12 px entre eles (`acessibilidade › Mobility`: "about 12 points of padding around elements that include a bezel").
- Rótulos dizem o que acontece (`escrita`): "Open the phone" e "Download resume", sem "Click here".
- Sem logotipo repetido, sem indicador de rolagem extra, sem número grande com gradiente (`marca › Resist the temptation to display your logo`; lente de craft: "Remove one accessory").

### 5. Descer até o celular

- O botão é um `<a href="#phone">`: funciona sem JavaScript.
- A rolagem suave vem de `scroll-behavior: smooth` somente dentro de `@media (prefers-reduced-motion: no-preference)`.
- Depois de chegar, o foco passa para a região do celular (`tabindex="-1"`), para o teclado e o leitor de tela continuarem de onde a rolagem parou.
- A seção do celular tem `min-height: 100dvh` e o aparelho fica centralizado, para a rolagem terminar com ele inteiro na tela.
- Um link "Skip to the phone" aparece no topo ao receber foco.

### 6. Celular real

O hero vem antes do app. A seção do celular ocupa `100dvh`, mas reserva uma faixa de 44 px no fim com o link "Summary" para a rolagem da página nunca ficar presa dentro do app. Isso evita o risco de os gestos de borda do celular, que usam `touch-action: none`, impedirem o visitante de sair para o resumo. No desktop, o mesmo link aparece abaixo do aparelho.

### 7. Fonte única de conteúdo

O resumo lê os módulos que o celular já usa:

| Seção | Fonte |
|---|---|
| About | `PROFILE` (`content/contact.ts`) e `INSTA_PROFILE.bio` |
| Experience | novo `content/career.ts`, também usado pelo destaque Career do InstaMe |
| Projects | `PROJECTS` (`content/projects.ts`): imagem, `problem`, `tags`, links |
| Skills | `SKILLS` (`content/skills.ts`): nome, símbolo e a frase curta |
| Contact | `contact.ts` e `public/cv/resume.pdf` |

A experiência hoje vive como texto dos slides do destaque Career. Ela é extraída para `content/career.ts` (organização, cargo, período, resumo), e o destaque passa a montar os slides a partir dele.

### 8. Elemento de assinatura

As formas de vidro do papel de parede do celular (azul e verde-água, já desenhadas em `Wallpaper.tsx`) são reaproveitadas como fundo decorativo do hero, ocupando o canto onde o celular "nasce". A página parece a tela do aparelho vazando para fora. O resto fica quieto: fundo `surface`, cartões `raised`, sem outra ilustração.

Crítica do plano: a paleta, a fonte e a composição saem do produto (o papel de parede do celular, o azul dos apps, o vermelho do "hoje"), e não do repertório de templates (creme com serifa, preto com verde-ácido, jornal com linhas finas, herói com número grande e gradiente). Um portfólio de outro produto não teria estas formas, então o plano é específico.

### 9. Movimento

Um único momento de destaque: o celular entra na tela com uma aproximação curta (escala de 0,96 a 1 e opacidade, cerca de 400 ms), disparada quando ele entra na área visível. Nada anima em interações frequentes (`movimento › Best practices`: "avoid adding motion to UI interactions that occur frequently"; "Let people cancel motion"). Com movimento reduzido: sem escala, deslocamento ou rolagem animada; a entrada vira troca de opacidade ou nenhuma (`acessibilidade › Cognitive`: substituir transições por fades).

### 10. Acessibilidade

- Regiões: `header`, `main`, `section` com títulos em ordem, um único `h1`, link para pular até o celular.
- Foco visível em todo controle, com contraste de pelo menos 3:1 com o fundo.
- Imagens do resumo com texto alternativo; símbolos de skills decorativos, com o nome ao lado.
- Informação nunca só por cor: o dia de hoje tem forma (círculo) além de cor.
- O celular continua com Escape e botões de voltar, porque gestos têm alternativa (`acessibilidade › Mobility`: "Offer alternatives to gestures").

### 11. Marca e termos da Apple

A skill vem das diretrizes da Apple, mas o site não usa marcas da Apple (`marca › Follow Apple's trademark guidelines`). Os apps do celular continuam sendo paródias com ícones próprios.

## Risks / Trade-offs

- **Gestos do celular travarem a rolagem da página no mobile** → faixa "Summary" de 44 px fora da área dos gestos, e teste em aparelho real.
- **Conteúdo duplicado ficar diferente** → fonte única em `content/`, com testes dos seletores.
- **A página competir com o celular pela atenção** → o hero termina em um botão que leva ao celular; o resumo só aparece depois dele.
- **Resumo longo no celular** → seções em uma coluna, imagens sob demanda.
- **Texto do hero ainda é proposta** → o texto exato é fácil de trocar e não altera a estrutura.

## Open Questions

Nenhuma que mude as specs ou as tarefas. O texto exato da frase do hero pode ser ajustado depois.
