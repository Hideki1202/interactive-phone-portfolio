# Tasks

## 1. Wallpaper da tela do aparelho

- [x] 1.1 Criar o SVG autoral do wallpaper com formas de vidro em azul e verde-água, sem imagens de terceiros. Verificar: arquivo existe e abre isolado no navegador sem erros.
- [x] 1.2 Renderizar o SVG como camada absoluta atrás de ícones e dock dentro de `phone__screen`, com `preserveAspectRatio="xMidYMid slice"`. Verificar: a tela inicial mostra o wallpaper cobrindo toda a área em 375, 768 e 1440 px.
- [x] 1.3 Ajustar o dock para fundo translúcido e garantir contraste WCAG AA dos rótulos sobre o wallpaper. Verificar: checagem de contraste nos dois temas.

## 2. Bolinha que segue o ponteiro

- [x] 2.1 Criar o componente `CursorBall` que guarda a posição-alvo em `ref` e interpola com `requestAnimationFrame` até a posição do ponteiro. Verificar: teste unitário da função de interpolação convergindo a menos de 0,5 px.
- [ ] 2.2 Limitar a bolinha à área da tela do aparelho, com `pointer-events: none`. Verificar: clicar em um ícone com a bolinha sobre ele abre o app.
- [ ] 2.3 Montar `CursorBall` somente quando `(pointer: fine)` e `(prefers-reduced-motion: reduce)` não estão ativos. Verificar: no mobile e com movimento reduzido, o elemento não existe no DOM.
- [ ] 2.4 Parar o loop de animação quando a bolinha chega ao alvo. Verificar: sem requisições de quadro depois de o ponteiro parar.

## 3. Verificação integrada

- [x] 3.1 Rodar `npm run build` e confirmar que passa. Verificar: build sem erros.
- [ ] 3.2 Testar no navegador em 375, 768 e 1440 px: wallpaper, bolinha, cliques nos ícones e ausência de rolagem horizontal. Verificar: checklist concluído com capturas.
