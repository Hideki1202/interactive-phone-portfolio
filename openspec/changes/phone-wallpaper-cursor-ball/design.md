# Design

## Context

A tela do aparelho usa `--screen-bg` como cor sólida em `src/shell/shell.css`, e `PhoneShell` renderiza barra de status, área de conteúdo e dock. Os requisitos estão em `specs/phone-wallpaper/spec.md` e `specs/cursor-follower/spec.md`; o motivo está em `proposal.md`.

## Goals / Non-Goals

**Goals:**
- Wallpaper autoral em SVG/CSS dentro da tela do aparelho, adaptável a 375, 768 e 1440 px.
- Bolinha que segue o ponteiro com suavização leve, restrita à tela do aparelho.
- Desligar a bolinha em `pointer: coarse` e com `prefers-reduced-motion`.

**Non-Goals:**
- Wallpaper atrás da moldura no desktop.
- Uso de imagens de terceiros.
- Biblioteca de animação ou física.

## Decisions

**Wallpaper em SVG inline dentro do `phone__screen`.** Um SVG com `preserveAspectRatio="xMidYMid slice"` cobre a tela sem distorção em qualquer proporção. Formas de vidro são paths com gradientes lineares nas cores da paleta (azuis e verde-água), e um leve `feGaussianBlur` nas bordas dá o efeito de suavização. Alternativa descartada: gradiente só com CSS, porque não consegue as formas curvas da referência com a mesma leveza.

**Camada de wallpaper atrás do conteúdo.** O SVG fica em posição absoluta com `z-index` abaixo de ícones e do dock, e o dock ganha fundo translúcido para manter contraste. Alternativa descartada: colocar o wallpaper no `body`, o que fugiria do escopo decidido.

**Bolinha como componente próprio com estado em ref.** Um componente `CursorBall` ouve `pointermove` na tela do aparelho e guarda a posição-alvo em `ref`. Um `requestAnimationFrame` interpola a posição atual até o alvo com fator fixo (mola leve), sem re-renderizar o React a cada quadro. O loop para quando a distância fica abaixo de 0,5 px. Alternativa descartada: `useState` por quadro, que causaria re-renderizações desnecessárias.

**Desligamento por media query e preferência.** `matchMedia('(pointer: coarse)')` e `matchMedia('(prefers-reduced-motion: reduce)')` decidem se o componente é montado. Assim não há listener nem loop em dispositivos de toque.

**Não captura eventos.** A bolinha usa `pointer-events: none`, então cliques atravessam para os ícones.

## Risks / Trade-offs

- **Desempenho com muitos quadros** → loop só roda enquanto a bolinha se move, e não re-renderiza o React.
- **Contraste dos rótulos sobre o wallpaper** → dock com fundo translúcido e teste de contraste WCAG AA.
- **Blur de SVG pesado em aparelhos antigos** → usar um único filtro no SVG estático, sem animação do filtro.

## Migration Plan

Mudança aditiva: sem migração. Para reverter, remover a camada do wallpaper e o componente `CursorBall`.

## Open Questions

Nenhuma. O tamanho exato da bolinha e o fator da mola podem ser ajustados visualmente na implementação, sem mudar as specs.
