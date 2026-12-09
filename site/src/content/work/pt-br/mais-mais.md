---
title: "Landing page da Mais Mais"
slug: "mais-mais"
locale: "pt-br"
category: "Websites"
summary: "Protótipo da página de apresentação de uma marca de provedor de internet regional, com escolha de cidade, planos e um carrossel animado na abertura."
role: "Desenvolvedor único"
period: "2025-05 – 2025-05"
client: "Mais Mais"
status: "Protótipo"
stack: ["Nuxt 3", "Vue 3", "TypeScript", "Tailwind CSS", "Pinia", "GSAP (ScrollTrigger)", "Lucide icons"]
featured: false
order: 15
cover: "../../../assets/work/mais-mais/01-hero.webp"
highlights:
  - "Carrossel na abertura com botão de pausa e um anel que mostra quanto falta para o próximo slide"
  - "A cidade escolhida no menu fica guardada para que outras seções possam usá-la depois"
  - "Animações que acompanham a rolagem da página"
screens:
  - file: "../../../assets/work/mais-mais/01-hero.webp"
    caption: "Página inicial, primeira tela no desktop."
  - file: "../../../assets/work/mais-mais/03-scroll.webp"
    caption: "Página inicial, terceira tela."
  - file: "../../../assets/work/mais-mais/10-mobile.webp"
    caption: "A mesma página no celular."
    mobile: true
---
## Contexto
A Mais Mais é uma marca de provedor de internet que atende algumas cidades de uma mesma região. A marca mistura internet com estilo de vida, e o texto vende um Wi-Fi rápido e estável com personalidade. A página apresenta a marca, lista os planos (básico, turbo e empresarial) e leva o visitante ao contato, à área do cliente e à contratação.

## O que eu fiz
Fiz o protótipo sozinho, em Nuxt 3.

- Uma página única com menu e seções de abertura, produtos, sobre e contato.
- O carrossel da abertura, feito do zero: troca de slides com transição suave, marcadores, botões de anterior e próximo, e um botão de pausa com um anel que avança a cada sete segundos e para quando o mouse passa por cima.
- A escolha de cidade no menu, guardada num lugar comum para que outras seções possam usá-la.
- Uma seção animada que acompanha a rolagem.
- As cores da marca e as fontes junto com o site.

## Decisões
**Um carrossel próprio.** Optei por um componente pequeno em vez de uma biblioteca de carrossel, para que o anel de progresso, a pausa com o mouse e o recomeço ao navegar manualmente funcionassem juntos.

**A cidade num lugar comum.** A cidade escolhida não fica presa ao menu. Fica guardada onde as outras seções conseguem ler, para que a página possa mostrar planos e ofertas por cidade.

**Animação carregada só no navegador.** A página é montada no servidor sem a biblioteca de animação, que só é carregada quando a página chega ao navegador do visitante.

## Onde está hoje
É um protótipo.
