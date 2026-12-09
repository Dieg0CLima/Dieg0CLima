---
title: "Site da Life Link"
slug: "life-link"
locale: "pt-br"
category: "Websites"
summary: "A página de apresentação da empresa onde trabalho, uma consultoria de software e integração, montada sobre regras visuais documentadas antes do código."
role: "Desenvolvedor único, interno"
period: "2026-03 – 2026-03"
client: "Life Link, onde trabalho"
stack: ["Nuxt 4", "Vue 3", "TypeScript", "Tailwind CSS 4", "Reka UI", "VueUse", "Resend"]
featured: false
order: 13
cover: "../../../assets/work/life-link/01-hero.webp"
highlights:
  - "Regras de cor, tipografia, espaçamento e acessibilidade escritas antes dos componentes"
  - "Formulário de contato que envia pelo servidor, sem expor a chave do serviço de e-mail, e barra robôs"
  - "Cada página com título e descrição próprios para o Google, e os dados da empresa informados aos buscadores"
screens:
  - file: "../../../assets/work/life-link/01-hero.webp"
    caption: "Página inicial, primeira tela no desktop."
  - file: "../../../assets/work/life-link/02-scroll.webp"
    caption: "Página inicial, segunda tela."
  - file: "../../../assets/work/life-link/03-scroll.webp"
    caption: "Página inicial, terceira tela."
  - file: "../../../assets/work/life-link/04-scroll.webp"
    caption: "Página inicial, quarta tela."
  - file: "../../../assets/work/life-link/05-scroll.webp"
    caption: "Página inicial, mais abaixo."
  - file: "../../../assets/work/life-link/10-mobile.webp"
    caption: "A mesma página no celular."
    mobile: true
---
## Contexto
A Life Link, empresa onde trabalho, desenvolve plataformas digitais, automação de processos, integrações de sistemas, infraestrutura em nuvem e IA aplicada para outras empresas. Ela precisava de uma página que apresentasse esses serviços, mostrasse os logos de parceiros e clientes e levasse o visitante a pedir um diagnóstico.

## O que eu fiz
Fiz a página sozinho, em Nuxt 4.

- As seções de abertura, sobre, serviços, parceiros, clientes, chamada para ação e contato, com cabeçalho e rodapé.
- Um pequeno kit de componentes reaproveitados, para que toda seção seja montada com as mesmas peças.
- Uma faixa de logos que corre sozinha e para quando o mouse passa por cima.
- Animações que disparam quando cada seção aparece na tela.
- O formulário de contato: confere os campos e o e-mail, descarta envios de robôs com um campo escondido e manda a mensagem pelo Resend, um serviço de e-mail.
- O título e a descrição próprios de cada página, e os dados da empresa num formato que os buscadores conseguem ler.

## Decisões
**Documentar as regras visuais primeiro.** Antes dos componentes, escrevi as regras de cor, tipografia, espaçamento, estados, estrutura das seções, telas de vários tamanhos e acessibilidade, como foco visível e contraste. Os componentes seguem essas regras, em vez de cada um ter um estilo solto.

**O e-mail sai pelo servidor.** O formulário manda os dados para o servidor do site, e é ele quem fala com o serviço de e-mail. A chave desse serviço nunca chega ao navegador.

**Animação leve.** As animações usam recursos do próprio navegador, sem uma biblioteca de animação pesada.
