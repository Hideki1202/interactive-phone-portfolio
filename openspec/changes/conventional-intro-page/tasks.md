# Tasks

## 1. Base visual: tokens, tipografia e estrutura da página

- [x] 1.1 Definir os tokens de cor (`surface`, `raised`, `content`, `content-secondary`, `accent`, `signal`, `border`) como variáveis CSS, com as aparências clara e escura por `prefers-color-scheme` e a variante de `prefers-contrast: more`. Verificar: um teste lê os pares de cor do CSS e confirma texto ≥ 4,5:1 e bordas ≥ 3:1 nas duas aparências.
- [ ] 1.2 Definir os papéis tipográficos (`display`, `title`, `headline`, `body`, `secondary`, `caption`) em `rem`, com fonte do sistema. Verificar: nenhum texto computado abaixo de 12 px e texto corrido de 17 px, conferido no navegador em 100% e 200%.
- [x] 1.3 Criar a estrutura da página em três regiões (hero, `#phone`, resumo) com `header`, `main` e títulos em ordem, e ajustar `App.tsx` e o CSS do aparelho para o celular viver dentro da seção `#phone`. Verificar: o celular continua funcionando como hoje e a página tem um único `h1`.

## 2. Dados compartilhados

- [x] 2.1 Extrair a experiência para `src/content/career.ts` (organização, cargo, período, resumo) e fazer o destaque Career do InstaMe montar seus slides a partir dele. Verificar: teste unitário dos dados e conferência no navegador de que os slides continuam iguais.
- [x] 2.2 Criar os seletores do resumo em `src/content/summary.ts`, que montam About, Experience, Projects, Skills e Contact a partir de `contact.ts`, `career.ts`, `projects.ts` e `skills.ts`. Verificar: testes unitários confirmando que alterar um dado de origem altera o resumo.

## 3. Hero

- [x] 3.1 Criar o hero com o título "Matheus Hideki", "Interactive Phone Portfolio" e a frase curta, ocupando a primeira tela. Verificar: capturas em 375, 768 e 1440 px mostram o hero como primeira seção.
- [x] 3.2 Criar os botões "Open the phone" (link `#phone`) e "Download resume" (baixa `resume.pdf`), com 44 px de altura mínima e 12 px de espaço entre eles. Verificar: medição no navegador dos alvos e do espaço, e o download do PDF.
- [x] 3.3 Implementar a descida: `scroll-behavior: smooth` só sem movimento reduzido, seção `#phone` com `min-height: 100dvh` e foco movido para o celular ao chegar, mais o link "Skip to the phone". Verificar: no navegador, o botão leva ao celular centralizado e o foco do teclado vai para ele; com movimento reduzido, a rolagem é instantânea.
- [x] 3.4 Reusar as formas do papel de parede como fundo decorativo do hero, com `aria-hidden`. Verificar: captura mostrando as formas saindo do canto do celular, e contraste do texto sobre elas ≥ 4,5:1.

## 4. Seção do celular

- [x] 4.1 Centralizar o aparelho na seção `#phone` e criar o link "Summary" abaixo dele. Verificar: em 1440 px o aparelho fica centralizado e o link leva ao resumo.
- [ ] 4.2 No celular real, ocupar `100dvh` com a faixa de 44 px do link "Summary" fora das zonas de gesto. Verificar: em dispositivo móvel real, é possível rolar da seção do celular até o resumo sem ficar preso.
- [ ] 4.3 Criar a entrada do celular (aproximação curta ao entrar na tela), desligada com movimento reduzido. Verificar: captura da transição e confirmação de que não há animação com `prefers-reduced-motion`.

## 5. Resumo convencional

- [x] 5.1 About: foto, cargo e bio. Verificar: o texto vem de `summary.ts` e a foto tem texto alternativo.
- [x] 5.2 Experience: cada experiência com organização, período e resumo, em ordem cronológica inversa. Verificar: confere com `career.ts`.
- [x] 5.3 Projects: cada projeto com imagem, descrição, tecnologias e links, em grade de 1, 2 ou 3 colunas conforme a largura. Verificar: imagens carregam sob demanda e a grade muda por largura, não por dispositivo.
- [x] 5.4 Skills: tecnologias com símbolos e a frase curta. Verificar: símbolos decorativos e nome em texto ao lado.
- [x] 5.5 Contact: LinkedIn, GitHub, e-mail e "Download resume", mais o link de volta ao celular. Verificar: links abrem corretamente e o e-mail vem das variáveis de ambiente.

## 6. Acessibilidade e verificação integrada

- [ ] 6.1 Conferir foco visível (≥ 3:1) em todo controle e a navegação completa só com o teclado. Verificar: percurso com Tab de ponta a ponta no navegador.
- [ ] 6.2 Conferir regiões, ordem dos títulos e leitura por leitor de tela. Verificar: auditoria de acessibilidade do navegador sem erros críticos.
- [x] 6.3 Testar 375, 768 e 1440 px sem rolagem horizontal e com texto a 200%. Verificar: capturas e medição de `scrollWidth`.
- [ ] 6.4 Testar a página em um celular real (rolagem entre hero, app e resumo, gestos do app e botão de descer). Verificar: checklist concluído em Safari iOS e Chrome Android.
- [ ] 6.5 Rodar o Lighthouse (desempenho e acessibilidade). Verificar: resultados registrados, com acessibilidade ≥ 95.

## Workflow follow-up

- Reconciliar a change `portfolio-smartphone-pov`: marcar a tarefa 5.2 e o requisito "Atalho discreto fora do aparelho" como atendidos por `conventional-intro-page`.
- Arquivar esta change depois de implementada e verificada.
