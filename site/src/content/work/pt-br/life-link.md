---
title: "Site da Life Link"
slug: "life-link"
locale: "pt-br"
category: "Websites"
summary: "A landing page institucional de uma consultoria de software e integração, com um design system documentado e um formulário de contato via Resend."
role: "Desenvolvedor único, interno"
period: "2026-03 – 2026-03"
client: "Life Link (empregador)"
stack: ["Nuxt 4", "Vue 3", "TypeScript", "Tailwind CSS 4", "Reka UI", "VueUse", "Resend"]
featured: false
order: 13
cover: "../../../assets/work/life-link/01-hero.webp"
highlights:
  - "Landing de página única montada com componentes reutilizáveis de seção e de UI kit"
  - "Design tokens e padrões de seção documentados no repositório"
  - "Formulário de contato enviado pelo servidor via Resend, com validação e honeypot"
  - "Composable de SEO por página e dados de Organization do schema.org"
screens:
  - file: "../../../assets/work/life-link/01-hero.webp"
    caption: "Página inicial, primeira tela no desktop."
  - file: "../../../assets/work/life-link/02-scroll.webp"
    caption: "Página inicial, segunda tela"
  - file: "../../../assets/work/life-link/03-scroll.webp"
    caption: "Página inicial, terceira tela"
  - file: "../../../assets/work/life-link/04-scroll.webp"
    caption: "Página inicial, quarta tela"
  - file: "../../../assets/work/life-link/05-scroll.webp"
    caption: "Página inicial, mais abaixo"
  - file: "../../../assets/work/life-link/10-mobile.webp"
    caption: "A mesma página no celular."
    mobile: true
---
## Contexto
A Life Link, empresa onde trabalho, desenvolve plataformas digitais, automação de processos, integrações de sistemas, infraestrutura em nuvem e IA aplicada para outras empresas. Ela precisava de uma landing page que apresentasse esses serviços, mostrasse logos de parceiros e clientes e transformasse visitantes em pedidos de diagnóstico.

## O que construí
- Uma landing em Nuxt 4 com seções de hero, sobre, serviços, parceiros, clientes, chamada para ação e contato, além de header e footer compartilhados.
- Um pequeno UI kit (Button, Card, Badge, Input, Section, SectionHeader, Container, LogoCarousel) sobre os tokens de tema do Tailwind 4, para que toda seção seja montada com as mesmas peças.
- Um marquee de logos em CSS que pausa no hover.
- Animações de revelação no scroll guiadas por um composable que usa a API IntersectionObserver.
- Um endpoint de contato (`server/api/contact.post.ts`) que valida os campos e o formato do e-mail, descarta envios de bots por meio de um campo honeypot oculto e envia a mensagem pela API do Resend, usando endereços de remetente e destinatário vindos da runtime config.
- Um composable `usePageSeo`, uma configuração de head em `pt-BR` com template de título e ícones, e dados JSON-LD da organização no footer.

## Decisões-chave
**Documentar o design system primeiro.** A pasta `docs/` define os tokens semânticos de cor, a escala tipográfica, o espaçamento, os estados, a estrutura das seções, a responsividade e as regras de acessibilidade (anéis de foco visíveis, contraste). Os componentes seguem essas regras em vez de estilos avulsos.

**Enviar e-mail pelo servidor.** O formulário faz POST para uma rota de servidor do Nuxt, então a chave do provedor de e-mail fica no servidor e o front end só vê sucesso ou erros de validação.

**Movimento barato.** Os efeitos de revelação usam IntersectionObserver e transições CSS em vez de um runtime de animação pesado, em linha com as notas de performance das diretrizes de UI/UX.
