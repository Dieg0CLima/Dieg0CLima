---
title: "Vitrine MyCollection"
slug: "mycollection"
locale: "pt-br"
category: "Websites"
summary: "Uma vitrine de moda e acessórios em que o visitante escolhe o produto e fecha a compra pelo WhatsApp, com um contador de cliques próprio, sem ferramentas de terceiros."
role: "Desenvolvedor único"
period: "2025-05 – 2025-05"
client: "MyCollection"
stack: ["Nuxt 3", "Vue 3", "Tailwind CSS", "Nuxt UI", "Node.js", "Express", "SQLite", "Docker"]
featured: false
order: 14
cover: "../../../assets/work/mycollection/01-hero.webp"
highlights:
  - "O botão \"Comprar no WhatsApp\" abre a conversa com a loja que vende aquele produto"
  - "Registra visitas, produtos vistos e cliques no WhatsApp sem ferramentas de análise de terceiros"
  - "Os produtos ficam num único arquivo de dados, fácil de editar"
screens:
  - file: "../../../assets/work/mycollection/01-hero.webp"
    caption: "Página inicial, primeira tela no desktop."
  - file: "../../../assets/work/mycollection/02-scroll.webp"
    caption: "Página inicial, segunda tela."
  - file: "../../../assets/work/mycollection/03-scroll.webp"
    caption: "Página inicial, terceira tela."
  - file: "../../../assets/work/mycollection/10-mobile.webp"
    caption: "A mesma página no celular."
    mobile: true
---
## Contexto
A MyCollection mostra numa página produtos de moda: acessórios, calçados e roupas. Não há carrinho nem pagamento. O visitante navega, abre um produto e fecha a compra numa conversa de WhatsApp com quem vende.

## O que eu fiz
Fiz o site e o contador de cliques sozinho.

- O site em Nuxt 3: abertura, grade de produtos e uma página para cada produto, com preço, preço promocional de lançamento, características, loja de origem e fotos com zoom.
- Os produtos num único arquivo de dados, para editar o catálogo sem mexer nas telas.
- O botão "Comprar no WhatsApp", que abre a conversa com a loja que vende o item, já com o nome do produto e o link para a página dele.
- O registro da primeira visita de cada navegador, de cada produto visto e de cada clique no WhatsApp.
- Um pequeno serviço próprio que guarda esses registros num banco de dados simples. Cada registro tem o tipo de evento, o produto, o endereço IP e o navegador de quem acessou, e nada disso é enviado a outra empresa. Ele tem uma lista dos sites autorizados a chamá-lo.

## Decisões
**Venda pelo WhatsApp, sem loja online.** Num catálogo pequeno, carrinho, checkout e pagamento dariam muito trabalho para pouco uso. O site mostra os produtos e leva o cliente para a conversa com a loja, que fecha a venda por lá.

**Um contador de cliques próprio.** Para saber quais produtos são vistos e quais levam a um clique no WhatsApp, preferi um contador próprio a uma ferramenta de análise de outra empresa. Ele responde a essas duas perguntas, e a página não carrega nenhum código de terceiros.
