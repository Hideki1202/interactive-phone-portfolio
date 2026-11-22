# Tarefas: Portfólio Interativo em Formato POV de Smartphone

## 1. Base do projeto

- [x] 1.1 Criar projeto Vite + React + TypeScript com scripts `dev`, `build`, `preview` e `test` (Vitest)
- [ ] 1.2 Configurar ESLint e Prettier
- [ ] 1.3 Consolidar tokens de design (cores, tipografia, espaçamento) e tema claro/escuro via variáveis CSS
- [x] 1.4 Criar a estrutura de pastas do shell e dos apps (`shell/`, `apps/`, `state/`)

## 2. Modelo de conteúdo

- [ ] 2.1 Definir tipos TypeScript para `Project`, `Skill`, `Highlight`, `Post`, `Profile` e `Contact`
- [ ] 2.2 Criar arquivos de conteúdo iniciais em `src/content/` com dados de exemplo
- [ ] 2.3 Substituir o placeholder `public/cv/resume.pdf` pelo currículo real e validar o download

## 3. Casca do aparelho (`phone-shell`)

- [x] 3.1 Implementar `PhoneShell` com barra de status, área de conteúdo e dock inferior
- [x] 3.2 Implementar `HomeScreen` com os apps fora do dock (Files)
- [x] 3.3 Implementar `AppHost` com os apps de tela cheia (Files e Notes) e a barra genérica para os placeholders
- [x] 3.4 Preservar estado de cada app (inclusive o local aberto no Files) ao sair e voltar
- [x] 3.5 Barra de status com hora real, sinal, wifi, bateria (nível real quando disponível) e ilha da câmera frontal
- [x] 3.6 Dock com Contacts, InstaMe, TechZap e ProjTok, exibido apenas na home
- [x] 3.7 Gestos: arrastar para cima a partir da barra inferior volta à home; arrastar a partir das bordas volta um passo; tecla Escape
- [x] 3.8 Transições animadas (abrir, home, entrar em sub-tela, voltar) com fade sob `prefers-reduced-motion`
- [x] 3.9 Manter a largura do aparelho estável em todas as telas
- [x] 3.11 Widget de calendário no meio da tela inicial, com o dia de hoje em destaque
- [x] 3.10 Wallpaper autoral e bolinha que segue o ponteiro (change `phone-wallpaper-cursor-ball`)

## 4. Apps

- [x] 4.1 **ProjTok**: feed vertical com snap scroll, cards com várias imagens (botões de anterior e próxima), encaixe inteiro com fundo sólido quando a proporção não serve, legenda, tags e links de código/ao vivo
- [x] 4.9 ProjTok: coluna de ações (perfil, curtir, comentários, salvar), "Read more" e seção de comentários com os textos longos do autor
- [ ] 4.10 Escrever os comentários reais dos projetos em `src/content/projects.ts` (campo `comments`); o Kronos, o Constroo Conecta e o GiftMemories já estão escritos, faltam os projetos de exemplo
- [x] 4.12 Fotos em tudo: foto de perfil única (Contacts, Messages, ProjTok, InstaMe) e fotos opcionais em skills, playlist, favoritos, destaques e papel de parede
- [x] 4.14 Currículo em inglês em `public/cv/resume.pdf` e skills do TechZap com conversas específicas, símbolos da stack e sem níveis numéricos
- [ ] 4.13 Adicionar a sua foto de perfil em `public/media/` e referenciá-la em `PROFILE.photo` (`src/content/contact.ts`)
- [x] 4.11 InstaMe com fotos: avatar, capas e slides dos destaques, miniaturas na grade e posts com várias fotos em carrossel
- [ ] 4.8 Adicionar as imagens reais dos projetos em `public/media/` e referenciá-las em `src/content/projects.ts` (formato vertical ~720x1280, abaixo de ~300 KB)
- [x] 4.2 **TechZap**: lista de skills como contatos, busca, filtro por categoria e conversa com mensagens exibidas de uma vez
- [x] 4.3 **InstaMe**: bio, destaques que abrem como stories, grade de publicações e visualização de post com legenda
- [x] 4.4 **Contacts (dock)**: cartão de contato do autor com barra de ícones (mail, linkedin, github), cartões de informação e `mailto:`
- [x] 4.6 **Browser, Messages e Music** (dock): favoritos, envio por `mailto:` e playlist visual sem áudio
- [x] 4.7 Ícones correspondentes: ProjTok (nota), TechZap (balão redondo), InstaMe (câmera) na home; telefone, bússola, mensagem e player no dock
- [x] 4.5 **Files e Notes**: Browse, listagem única, `resume.pdf` (baixa e abre em nova aba), arquivos `.txt` abrindo no Notes, tudo em inglês

## 5. Layout responsivo (`responsive-layout`)

- [ ] 5.1 Criar cena POV (fundo, mão e moldura do aparelho) para desktop
- [x] 5.2 Implementar menu discreto fora do aparelho com "Summary version" e "Download resume" (atendido pela change `conventional-intro-page`: hero com "Download resume" e resumo convencional abaixo do celular)
- [x] 5.3 Ocultar moldura, ilha e barra de status simulada no mobile real (`matchMedia` e `pointer`)
- [ ] 5.4 Validar em viewports de 375 px, 768 px e 1440 px sem rolagem horizontal da página

## 6. UX e acessibilidade (`ux-guidelines`)

- [ ] 6.1 Garantir que conversas e imagens carreguem sem animações de espera bloqueantes
- [ ] 6.2 Verificar que o CV fique a no máximo 3 toques da home e o Contacts a no máximo 2 gestos de qualquer app
- [ ] 6.3 Revisar `aria-label` em todos os ícones, foco visível e suporte a `prefers-reduced-motion` nos apps novos
- [ ] 6.4 Conferir contraste WCAG AA nos dois temas

## 7. Conteúdo e identidade

- [ ] 7.1 Revisar nomes, cores e ícones para garantir que são paródias próprias, sem assets oficiais
- [ ] 7.2 Substituir o conteúdo de EXEMPLO por conteúdo real em `src/content/` (`skills.ts`, `projects.ts`, `instagram.ts` com fotos em `public/media/`, `contact.ts`, `music.ts`)
- [ ] 7.3 Otimizar as imagens dos projetos (tamanho e formato) antes de publicar

## 8. Contato e publicação

- [ ] 8.1 Definir `VITE_CONTACT_EMAIL` e `VITE_GITHUB_URL` no ambiente de build (veja `.env.example`)
- [ ] 8.2 Revisar o cargo e o texto de Notes do cartão em `src/content/contact.ts`
- [ ] 8.3 Configurar build estático e publicar em hospedagem estática
- [ ] 8.4 Testar links externos (GitHub, LinkedIn, repositórios e demos) após o deploy

## 9. Verificação

- [ ] 9.1 Testar fluxo de recrutador: chegar ao CV em até 3 toques e ao Contacts em até 2 gestos
- [ ] 9.2 Testar gestos e transições em toque real (Safari iOS e Android Chrome) e no desktop (Chrome e Edge)
- [ ] 9.3 Rodar Lighthouse (desempenho e acessibilidade) e registrar resultados
