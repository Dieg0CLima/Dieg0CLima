---
title: "Vitrine MyCollection"
slug: "mycollection"
locale: "pt-br"
category: "Websites"
summary: "Uma vitrine de produtos para uma pequena coleção de moda e acessórios, com checkout pelo WhatsApp e um serviço leve e auto-hospedado de rastreamento de cliques."
role: "Desenvolvedor único"
period: "2025-05 – 2025-05"
client: "MyCollection"
stack: ["Nuxt 3", "Vue 3", "Tailwind CSS", "Nuxt UI", "Node.js", "Express", "SQLite", "Docker"]
featured: false
order: 14
cover: "../../../assets/work/mycollection/01-hero.webp"
highlights:
  - "Grade de produtos e páginas por produto em /produto/[id] com zoom de imagem"
  - "\"Comprar no WhatsApp\" direciona cada produto para o número da sua própria loja"
  - "Registra visitas, visualizações de produto e cliques no WhatsApp sem analytics de terceiros"
  - "Pequena API de rastreamento em Express + SQLite com allow-list de origens"
screens:
  - file: "../../../assets/work/mycollection/01-hero.webp"
    caption: "Página inicial, primeira tela no desktop."
  - file: "../../../assets/work/mycollection/02-scroll.webp"
    caption: "Página inicial, segunda tela"
  - file: "../../../assets/work/mycollection/03-scroll.webp"
    caption: "Página inicial, terceira tela"
  - file: "../../../assets/work/mycollection/10-mobile.webp"
    caption: "A mesma página no celular."
    mobile: true
---
## Contexto
A MyCollection reúne em uma única página produtos de algumas pequenas lojas locais (acessórios, calçados e roupas). Não há carrinho nem pagamento. Os visitantes navegam, abrem um produto e concluem a compra em uma conversa no WhatsApp com o vendedor.

## O que construí
- Um site em Nuxt 3 com hero, uma grade de vitrine de produtos e uma página de produto dinâmica (`/produto/[id]`) mostrando preço, preço promocional de lançamento, atributos, loja de origem e uma galeria de imagens com zoom ao clicar.
- Dados dos produtos mantidos em um único composable, para que o catálogo possa ser editado sem mexer nos componentes.
- Um botão "Comprar no WhatsApp" que abre uma conversa com a loja que vende o item, pré-preenchida com o nome do produto e um link de volta para a página dele.
- Um utilitário de rastreamento no cliente que registra a primeira visita (uma vez por navegador, usando localStorage), cada visualização de produto e cada clique no WhatsApp.
- Um serviço de rastreamento separado em Node.js/Express com três endpoints POST que gravam o evento, o ID do produto, o IP e o user agent no SQLite. As origens CORS vêm da configuração.
- Dockerfiles para o app Nuxt (build multi-stage) e para o serviço de rastreamento.

## Arquitetura
A vitrine roda como seu próprio servidor Nuxt. O navegador chama a API de rastreamento diretamente, e essa API armazena os eventos em um arquivo SQLite local. As duas partes compartilham apenas o contrato HTTP (`/api/track-visit`, `/api/track-product-view`, `/api/track-whatsapp-click`).

## Decisões-chave
**WhatsApp como checkout.** O site apresenta os produtos e passa a venda para o WhatsApp da própria loja, o que evita construir carrinho, checkout e pagamentos para um catálogo pequeno.

**Rastreamento próprio em vez de uma suíte de analytics.** Um serviço SQLite de três tabelas responde às perguntas que importam aqui (quais produtos recebem visualizações e quais levam a um clique no WhatsApp), sem scripts de terceiros na página.
