---
title: "CIOCIRCLE"
slug: "ciocircle"
locale: "pt-br"
category: "Websites"
summary: "Site público, área de membros e back office administrativo para uma associação de líderes de TI, com eventos, formulários, galerias e um hub de membros em expansão."
role: "Desenvolvedor único"
period: "2026-03 – 2026-12"
client: "CIOCIRCLE"
status: "Em desenvolvimento"
stack: ["Nuxt 4", "Vue 3", "TypeScript", "Nuxt UI", "IBM Carbon (web components)", "Ruby on Rails 8.1", "PostgreSQL", "Devise + JWT", "Active Storage / S3", "Kamal"]
featured: true
order: 10
cover: "../../../assets/work/ciocircle/01-home.webp"
highlights:
  - "Site público, área de membros e back office administrativo em um único app Nuxt e uma única API Rails"
  - "Formulários baseados em templates para candidaturas, inscrição em eventos e pesquisas"
  - "Login sem senha com códigos de uso único por e-mail e limites atômicos de tentativas"
  - "Ingressos com QR code assinados com Ed25519, com rotação de chaves, revogação e check-in"
  - "Demo estática de arquivo único do site inteiro com uma API simulada no navegador"
screens:
  - file: "../../../assets/work/ciocircle/01-home.webp"
    caption: "Página inicial do site público."
  - file: "../../../assets/work/ciocircle/02-about.webp"
    caption: "Sobre."
  - file: "../../../assets/work/ciocircle/03-events.webp"
    caption: "Eventos."
  - file: "../../../assets/work/ciocircle/04-event-calendar.webp"
    caption: "Calendário de eventos."
  - file: "../../../assets/work/ciocircle/05-journey.webp"
    caption: "Jornada anual de eventos."
  - file: "../../../assets/work/ciocircle/09-join.webp"
    caption: "Candidatura de associação com consentimento LGPD."
  - file: "../../../assets/work/ciocircle/11-admin.webp"
    caption: "Dashboard administrativo."
  - file: "../../../assets/work/ciocircle/12-admin-events.webp"
    caption: "Admin: eventos."
  - file: "../../../assets/work/ciocircle/13-admin-surveys.webp"
    caption: "Admin: pesquisas."
  - file: "../../../assets/work/ciocircle/14-admin-members.webp"
    caption: "Admin: solicitações de associação."
  - file: "../../../assets/work/ciocircle/15-admin-messages.webp"
    caption: "Admin: caixa de entrada de contato."
  - file: "../../../assets/work/ciocircle/10-login.webp"
    caption: "Login da área de membros."
---
## Contexto
Uma associação de líderes de TI no Brasil precisava de uma presença pública e de um lugar para conduzir suas atividades. Elas incluem eventos e jornadas anuais, candidaturas de associação, galerias de fotos, pesquisas e pedidos de media kit. O produto tem três faces: um site institucional público, uma área de membros e um back office administrativo onde a equipe publica conteúdo e trata as solicitações recebidas. Uma área mais nova, o "Hub", está sendo construída sobre ele para iniciativas, organizações, convidados e ingressos.

## O problema
A atividade da associação depende de formulários que mudam com frequência: candidaturas de associação, inscrição e avaliação de eventos e pesquisas. Codificar cada um de forma fixa não acompanharia o ritmo, então os formulários precisavam ser definidos como dados. O Hub depois elevou o nível de exigência em segurança e dados pessoais. Ele precisava de login sem senha, acesso baseado em papéis para vários perfis de membros, ingressos assinados para check-in e regras de retenção e anonimização para convidados segundo a lei brasileira de proteção de dados (LGPD). Tudo isso tinha de ser adicionado sem quebrar o site público, que o plano trata como congelado.

## O que construí
- O site público em Nuxt 4: páginas "Sobre", serviços, convênios, eventos com calendário, jornadas, galerias, pesquisas, contato, media kit e candidatura de associação.
- Um back office administrativo para eventos (com inscrições), galerias e upload de fotos, jornadas, templates de formulários, pesquisas e respostas, usuários, mensagens e pedidos de media kit.
- Uma camada de formulários dinâmicos (`useDynamicForm` e `FieldRenderer`) guiada por templates servidos pela API, com progresso em várias etapas.
- Uma API em Rails 8.1 com os namespaces `public`, `auth` e `admin`, controllers enxutos, um service por fluxo e um envelope uniforme `{success, data, meta, errors}`.
- Login sem senha por código enviado por e-mail. O código é gerado dentro do job em segundo plano e nunca passa pela fila nem pelos logs, com um contador atômico de tentativas por e-mail e rate limiting via rack-attack.
- Funcionalidades do Hub: cadastro de associação e de perfil ("Participe"), organizações, iniciativas, convidados e convites, ingressos com QR codes e check-in.
- Um log de auditoria, um outbox transacional de eventos de domínio e jobs de retenção e expurgo para os dados de convidados.

## Arquitetura
O app Nuxt conversa com a API Rails apenas por meio de `useApi`. Ele envia um JWT do Devise no header `Authorization` (em allowlist, então o logout o revoga), e middlewares de rota (`guest`, `auth`, `member`, `admin`) protegem as páginas. Nas rotas do Hub, composables e páginas nunca chamam `$fetch` diretamente. Eles passam por factories de serviço injetadas, para que os testes possam trocar por uma API falsa.
- **Web:** Nuxt UI e Tailwind v4 para o site e o admin. Os web components do IBM Carbon, encapsulados em componentes Vue `Hub*`, são usados apenas em `/hub/*` e no check-in.
- **API:** PostgreSQL, Solid Queue/Cache/Cable (sem Redis), Pundit para autorização, Active Storage no S3 em produção e disco local em desenvolvimento.
- **Deploy:** a API é entregue como imagem Docker com Kamal e Thruster, com uma configuração separada de staging. O repositório também tem um arquivo de build do AWS Amplify para a web.

## Decisões-chave
**Formulários como dados, não como páginas.** Os formulários de inscrição, avaliação, candidatura e pesquisa são templates com seções e campos armazenados na API. Os administradores criam novos formulários sem deploy, e o front end os renderiza de forma genérica.

**Login apenas por código.** A ADR elimina as senhas em favor de códigos de seis dígitos enviados por e-mail. Ela usa um único contador de tentativas por e-mail normalizado, reservado antes da comparação para evitar condições de corrida, de modo que o endpoint não pode ser usado para verificar se um e-mail existe.

**Carbon só onde compensa.** O Hub adota o IBM Carbon por meio de seus web components, mas o site público e o admin continuam no Nuxt UI. Isso limita a mudança às novas rotas e deixa o site existente intocado.

**Payloads de ingresso assinados e mínimos.** Os ingressos com QR code usam um formato versionado com JSON canônico e assinatura Ed25519, sem nenhum dado pessoal dentro. Toda falha de validação retorna o mesmo erro genérico, e a API suporta rotação de chaves e reemissão em massa.
