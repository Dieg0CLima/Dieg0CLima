---
title: "Site da Over Pilates"
slug: "over-pilates"
locale: "pt-br"
category: "Websites"
summary: "Um site de várias páginas para um estúdio de Pilates e fisioterapia, com páginas de serviços e links de agendamento pelo WhatsApp."
role: "Desenvolvedor front-end"
period: "2026-04 – 2026-06"
client: "Over Pilates"
status: "Em produção"
live: "https://www.overpilates.com.br"
stack: ["Nuxt 4", "Vue 3", "Nuxt UI", "Tailwind CSS 4", "TypeScript", "Node.js hosting"]
featured: false
order: 11
cover: "../../../assets/work/over-pilates/01-hero.webp"
highlights:
  - "Páginas de serviços de Pilates, fisioterapia, massoterapia e nutrição"
  - "Chamadas para ação no WhatsApp com mensagens pré-preenchidas"
  - "sitemap.xml e robots.txt gerados no servidor"
screens:
  - file: "../../../assets/work/over-pilates/01-hero.webp"
    caption: "Página inicial, primeira tela no desktop."
  - file: "../../../assets/work/over-pilates/02-scroll.webp"
    caption: "Página inicial, segunda tela"
  - file: "../../../assets/work/over-pilates/03-scroll.webp"
    caption: "Página inicial, terceira tela"
  - file: "../../../assets/work/over-pilates/05-scroll.webp"
    caption: "Página inicial, mais abaixo"
  - file: "../../../assets/work/over-pilates/10-mobile.webp"
    caption: "A mesma página no celular."
    mobile: true
---
## Contexto
Um estúdio que oferece Pilates, fisioterapia, massoterapia e nutrição precisava de um site que explicasse cada serviço e levasse os visitantes a uma conversa no WhatsApp. O site é em português e voltado a pessoas que procuram um estúdio perto delas.

## O que construí
- A estrutura inicial do site: layout do app Nuxt, navbar, header, footer, seção hero e as seções da página inicial (serviços, diferenciais, história da marca, localização).
- As páginas de serviços (Pilates, fisioterapia, massoterapia, nutrição), além das páginas sobre e de contato, construídas sobre um componente de hero compartilhado para páginas internas.
- Rotas de servidor que geram `sitemap.xml` e `robots.txt` para o domínio de produção.
- Trabalho com imagens (imagens de hero em WebP) e favicons para várias plataformas e dispositivos.
- A configuração de deploy em Node.js no provedor de hospedagem e ajustes finos na navegação.

## Decisões-chave
**Nuxt UI sobre Nuxt 4.** Partir do template do Nuxt UI trouxe componentes prontos e acessíveis e temas com Tailwind 4, então o trabalho pôde se concentrar em conteúdo e layout.
