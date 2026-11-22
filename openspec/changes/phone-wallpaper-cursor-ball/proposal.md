# Proposal

## Why

A tela do aparelho hoje é uma cor sólida, o que deixa a casca sem personalidade. Um wallpaper próprio dá identidade visual ao smartphone, e uma bolinha que segue o cursor adiciona uma interação lúdica dentro dessa tela, sem poluir os apps. Fazemos agora porque a casca do shell já está pronta e esses são os próximos ajustes de experiência.

## What Changes

- Adicionar um wallpaper de fundo na tela do aparelho, por trás de ícones e dock. O wallpaper é criado no projeto em SVG e CSS, com formas de vidro na paleta azul e verde-água. Nenhuma imagem de terceiros é usada.
- Adicionar uma bolinha que segue o ponteiro do mouse dentro da tela do aparelho, com suavização por mola leve.
- A bolinha fica desligada em dispositivos de toque (`pointer: coarse`) e quando o usuário prefere movimento reduzido (`prefers-reduced-motion`).
- Nenhuma mudança fora da tela do aparelho: o fundo da página atrás da moldura não muda.

## Capabilities

### New Capabilities

- `phone-wallpaper`: fundo visual autoral da tela do aparelho, com formas de vidro em gradiente, sem imagem de terceiros.
- `cursor-follower`: bolinha que segue o ponteiro dentro da tela do aparelho, com suavização, restrita a dispositivos com ponteiro fino e movimento não reduzido.

### Modified Capabilities

Nenhuma. O projeto ainda não tem specs principais em `openspec/specs/`; a capacidade `phone-shell` está na change `portfolio-smartphone-pov` e será tratada quando essa change for sincronizada.

## Impact

- Código: `src/shell/shell.css` (fundo da tela e estilos da bolinha), `src/shell/PhoneShell.tsx` (camada do wallpaper e da bolinha) e um componente novo para a bolinha, possivelmente com um hook de posição.
- Assets: um SVG próprio para o wallpaper em `public/` ou inline.
- Dependências: nenhuma nova.
- Desempenho: a animação usa `requestAnimationFrame` e roda só enquanto a bolinha se move.
