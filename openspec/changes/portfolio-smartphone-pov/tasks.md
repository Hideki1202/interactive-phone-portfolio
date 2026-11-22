# Tarefas: Portfólio Interativo em Formato POV de Smartphone

## 1. Base do projeto

- [x] 1.1 Criar projeto Vite + React + TypeScript em `interactive-phone-portfolio`
- [ ] 1.2 Configurar ESLint, Prettier e scripts `dev`, `build` e `preview`
- [ ] 1.3 Definir tokens de design (cores, tipografia, espaçamento) e tema claro/escuro via variáveis CSS
- [x] 1.4 Criar a estrutura de pastas definida em `design.md`

## 2. Modelo de conteúdo

- [ ] 2.1 Definir tipos TypeScript para `Project`, `Skill`, `Highlight`, `Post`, `Profile` e `Contact`
- [ ] 2.2 Criar arquivos de conteúdo iniciais em `src/content/` com dados de exemplo
- [ ] 2.3 Adicionar `public/cv/curriculo.pdf` e validar o link de download

## 3. Casca do aparelho (`phone-shell`)

- [x] 3.1 Implementar `PhoneShell` com barra de status, área de apps e dock inferior
- [x] 3.2 Implementar `HomeScreen` com ícones de ProjTok, TechZap, InstaMe e Arquivos
- [x] 3.3 Implementar `AppHost` com transição entre home e app e botão de voltar
- [x] 3.4 Preservar estado de cada app ao sair e voltar

## 4. Apps

- [ ] 4.1 **ProjTok**: feed vertical com snap scroll, card de projeto com vídeo/animação, legenda, tags e links
- [ ] 4.2 **TechZap**: lista de contatos (tecnologias), filtro por categoria, tela de conversa com roteiro objetivo
- [ ] 4.3 **InstaMe**: bio, destaques por tema, grade de publicações e visualização de post com legenda
- [ ] 4.4 **Contatos (dock)**: links de LinkedIn e GitHub, botão de e-mail e formulário de contato
- [ ] 4.5 **Arquivos/Notas**: visualização do PDF do currículo, botão de download e nota com soft skills

## 5. Layout responsivo (`responsive-layout`)

- [ ] 5.1 Criar cena POV (fundo, mão e moldura do aparelho) para desktop
- [ ] 5.2 Implementar menu discreto fora do aparelho com "Versão resumida" e "Baixar CV"
- [x] 5.3 Implementar detecção de modo (`matchMedia` + `pointer`) e ocultar a moldura no mobile
- [ ] 5.4 Validar em viewports de 375 px, 768 px e 1440 px sem rolagem horizontal da página

## 6. UX e acessibilidade (`ux-guidelines`)

- [ ] 6.1 Garantir que conversas e vídeos carreguem sem animações de espera bloqueantes
- [ ] 6.2 Verificar que CV e links de contato estejam a no máximo 2 toques da home
- [ ] 6.3 Aplicar `aria-label` em ícones, foco visível e suporte a `prefers-reduced-motion`
- [ ] 6.4 Conferir contraste WCAG AA nos dois temas

## 7. Conteúdo e identidade

- [ ] 7.1 Revisar nomes, cores e ícones para garantir que são paródias próprias, sem assets oficiais
- [ ] 7.2 Preencher bio, destaques, publicações e projetos com conteúdo real
- [ ] 7.3 Comprimir vídeos (≤ 15 s, ≤ 3 MB) e gerar posters

## 8. Contato e publicação

- [ ] 8.1 Integrar serviço de formulário com chave pública por variável de ambiente
- [ ] 8.2 Implementar fallback `mailto:` quando o formulário falhar
- [ ] 8.3 Configurar build estático e publicar em hospedagem estática
- [ ] 8.4 Testar links externos (GitHub, LinkedIn, repositórios e demos) após o deploy

## 9. Verificação

- [ ] 9.1 Testar fluxo de recrutador: abrir, chegar ao CV e ao contato em até 2 toques
- [ ] 9.2 Testar em Chrome, Edge, Safari iOS e Android Chrome
- [ ] 9.3 Rodar Lighthouse (desempenho e acessibilidade) e registrar resultados
