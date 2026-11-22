# Proposal

## Why

Hoje o site abre direto no celular. Quem chega com pouco tempo precisa entender o que é aquilo antes de explorar, e quem não quer explorar não tem onde encontrar o essencial. Uma apresentação convencional acima do celular resolve os dois casos: ela diz quem eu sou e convida a descer até o aparelho, e um resumo abaixo mostra o mais importante em formato de página comum, sem depender de abrir apps.

## What Changes

- Adicionar, **antes** do celular, uma seção de apresentação (hero) com o nome "Matheus Hideki", o título "Interactive Phone Portfolio", uma frase curta e dois botões: "Open the phone", que desce com rolagem suave até o celular, e "Download resume".
- Manter o celular como a seção central da página, agora alcançável pelo botão. No celular real, a apresentação também vem antes do app, com rolagem.
- Adicionar, **depois** do celular, um resumo convencional com About, Experience, Projects, Skills e Contact.
- Reaproveitar os dados que já existem (perfil, projetos, skills, experiência, contato) como fonte única, para a página e o celular nunca divergirem.
- Aplicar as regras de design da Apple (HIG) ao hero e ao resumo, com tokens de cor e tipografia calculados e verificados.
- Fora do escopo: a cena com a mão segurando o celular (tarefa 5.1 da change `portfolio-smartphone-pov`), que fica para depois.

## Capabilities

### New Capabilities

- `intro-page`: página convencional em volta do celular, com hero, botão de descida, resumo e regras de acessibilidade, tipografia, cor e movimento.

### Modified Capabilities

Nenhuma nas specs principais, que ainda estão vazias. Ao aplicar esta change, reconciliar com a change `portfolio-smartphone-pov`: a tarefa 5.2 e o requisito "Atalho discreto fora do aparelho" (menu "Summary version") passam a ser atendidos por esta página.

## Impact

- Código: nova estrutura de página em `src/` (hero, seção do celular, resumo), ajuste de `App.tsx` e do CSS do aparelho para viver dentro da seção, e um módulo de dados de experiência compartilhado com o InstaMe.
- Conteúdo: reaproveita `content/contact.ts`, `projects.ts`, `skills.ts` e `instagram.ts`; nenhum texto novo além do hero.
- Dependências: nenhuma.
- Desempenho: nenhum recurso novo pesado; imagens do resumo reusam as de `public/media/` com carregamento sob demanda.
