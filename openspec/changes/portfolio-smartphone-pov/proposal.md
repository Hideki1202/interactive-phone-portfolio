# Proposta: Portfólio Interativo em Formato POV de Smartphone

## Por quê

O portfólio tradicional, com rolagem linear, não demonstra habilidades de UX/UI nem cria memória na visita do recrutador, tech lead ou cliente. Propomos uma experiência em primeira pessoa (POV) na qual o visitante explora trajetória, habilidades e projetos interagindo com aplicativos de uma tela de smartphone. A própria interface serve como prova de capacidade técnica e de experiência do usuário.

## O que muda

Criar a aplicação web do portfólio composta por:

- **Casca do aparelho (`phone-shell`)**: tela de smartphone com barra de status (hora real, sinal, wifi e bateria), câmera frontal, tela inicial, dock inferior exibido só na home e navegação por gestos (arrastar para cima volta à home; arrastar das bordas volta um passo), com animações entre telas.
- **Quatro apps principais** com paródias visuais de marcas conhecidas (sem uso de marca registrada):
  - **ProjTok** (inspirado no TikTok): feed vertical com *snap scroll* de projetos, cada um com demonstração, resumo do problema e links (GitHub / ao vivo) e tags de tecnologia.
  - **TechZap** (inspirado no WhatsApp): lista de "contatos" = tecnologias, com conversa objetiva sobre domínio, uso no dia a dia e projetos relacionados; filtro por categoria (Front-end, Back-end, Design).
  - **InstaMe** (inspirado no Instagram): bio, destaques (Formação, Carreira e Setup, com o conteúdo do currículo), grade de publicações com legendas que contam a história por trás de cada marco.
  - **Contacts (dock)**: app no dock com LinkedIn, GitHub, e-mail com um clique e formulário de contato.
- **Files e Notes** (em inglês): o Files tem tela Browse e uma listagem única de arquivos. `resume.pdf` baixa o currículo e o abre em nova aba; os arquivos de texto (`wifi_password.txt` e `do_not_open.txt`, este com o link do LinkedIn) abrem no app Notes com animação de redirecionamento.
- **Layout responsivo**: no desktop, cena POV com fundo contextual e mão segurando o aparelho, mais um atalho discreto fora do celular para versão resumida ou download do CV. No mobile real, a moldura é ocultada e os apps ocupam 100% da tela.

## Impacto

- Novo código de front-end a partir do zero no repositório `interactive-phone-portfolio`.
- Conteúdo (textos, imagens, vídeos, PDF do currículo) será alimentado por arquivos locais, sem backend.
- Nenhuma integração com serviços externos além de links de saída (GitHub, LinkedIn, e-mail).

## Fora do escopo

- Backend próprio para o formulário de contato (o envio usa um serviço de formulário de terceiros ou `mailto:`; a escolha fica para o `design.md`).
- Painel administrativo para editar conteúdo.
- Autenticação, área restrita ou coleta de dados de analytics.
- Versão em outros idiomas além do português nesta primeira entrega.
- Reprodução de marcas, logotipos oficiais ou ícones protegidos por direitos de marca registrada.
