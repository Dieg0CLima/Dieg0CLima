---
title: "Landing page da Mais Mais"
slug: "mais-mais"
locale: "pt-br"
category: "Websites"
summary: "Um protótipo de landing page para a marca de um provedor de internet regional, com seletor de cidade, cards de planos e um carrossel animado no hero."
role: "Desenvolvedor único"
period: "2025-05 – 2025-05"
client: "Mais Mais"
status: "Protótipo"
stack: ["Nuxt 3", "Vue 3", "TypeScript", "Tailwind CSS", "Pinia", "GSAP (ScrollTrigger)", "Lucide icons"]
featured: false
order: 15
cover: "../../../assets/work/mais-mais/01-hero.webp"
highlights:
  - "Carrossel no hero com botão de play/pause com progresso circular"
  - "Seletor de cidade na navbar apoiado em uma store Pinia"
  - "Layout infinito guiado pelo scroll, animado com GSAP ScrollTrigger"
  - "Seção de planos básico, turbo e empresarial"
screens:
  - file: "../../../assets/work/mais-mais/01-hero.webp"
    caption: "Página inicial, primeira tela no desktop."
  - file: "../../../assets/work/mais-mais/03-scroll.webp"
    caption: "Página inicial, terceira tela"
  - file: "../../../assets/work/mais-mais/10-mobile.webp"
    caption: "A mesma página no celular."
    mobile: true
---
## Contexto
A Mais Mais é uma marca de provedor de internet que atende algumas cidades de uma mesma região. Seu posicionamento combina conectividade com estilo de vida, e o texto vende um Wi-Fi rápido e estável com personalidade. A landing page apresenta a marca, lista seus planos e direciona os visitantes para o contato, a área do cliente e a contratação.

## O que construí
- Uma landing de página única em Nuxt 3 com navbar e seções de hero, produtos, sobre e contato.
- Um carrossel de hero construído do zero: os slides são trocados como componentes dinâmicos com transição de fade, bullets e botões de anterior/próximo, e um botão de play/pause com um anel de progresso circular que avança o slide a cada sete segundos e pausa no hover.
- Um seletor de cidade na navbar. A cidade selecionada fica em uma pequena store Pinia, para que outras seções possam reagir à localização do visitante no futuro.
- Uma seção de scroll animada com GSAP ScrollTrigger, registrada por meio de um plugin Nuxt somente de cliente.
- Um tema Tailwind com as cores da marca e fontes auto-hospedadas.

## Decisões-chave
**Carrossel próprio em vez de uma biblioteca.** O Swiper estava instalado, mas o hero usa um pequeno componente próprio para que o anel de progresso, a pausa no hover e o reinício na navegação manual funcionem em conjunto.

**Localização como estado compartilhado.** Manter a cidade no Pinia em vez de na navbar prepara a página para mostrar planos e ofertas por cidade.

**Animação somente no cliente.** O GSAP é carregado em um plugin `.client`, então a renderização no servidor não toca em APIs exclusivas do navegador.
