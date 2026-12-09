---
title: "Site da ABA Uniformes"
slug: "aba-uniformes"
locale: "pt-br"
category: "Websites"
summary: "O site-catálogo de um fabricante de uniformes, feito para trocar uma landing page antiga e levar o visitante a pedir orçamento pelo WhatsApp."
role: "Desenvolvedor único"
period: "2026-10 – 2026-10"
client: "ABA Uniformes"
status: "Em desenvolvimento"
stack: ["Astro", "TypeScript", "Tailwind CSS 4", "React (islands)", "Playwright", "axe-core", "Vitest", "Vercel"]
featured: false
order: 12
cover: "../../../assets/work/aba-uniformes/01-hero.webp"
highlights:
  - "Todo link de orçamento é montado num lugar só, então número e mensagem nunca ficam diferentes entre páginas"
  - "A publicação falha se sobrar texto de exemplo ou um link de WhatsApp montado à mão"
  - "Testes de acessibilidade no navegador escritos antes do código, e testes de contraste das cores da marca"
screens:
  - file: "../../../assets/work/aba-uniformes/01-hero.webp"
    caption: "Página inicial, primeira tela no desktop."
  - file: "../../../assets/work/aba-uniformes/03-scroll.webp"
    caption: "Página inicial, terceira tela."
  - file: "../../../assets/work/aba-uniformes/04-scroll.webp"
    caption: "Página inicial, quarta tela."
  - file: "../../../assets/work/aba-uniformes/10-mobile.webp"
    caption: "A mesma página no celular."
    mobile: true
---
## Contexto
Um fabricante de uniformes queria um site de verdade no lugar de uma única landing page em WordPress. O objetivo é um só: fazer o visitante pedir orçamento pelo WhatsApp. Não há loja, login nem formulário de contato.

## O que eu fiz
Fiz o site sozinho, em Astro.

- As páginas: inicial, catálogo de uniformes filtrado por segmento, uma página para cada modelo, portfólio com carrossel e galeria de fotos, sobre, contato, política de privacidade e página de erro.
- O conteúdo do cliente (modelos, portfólio, depoimentos) em arquivos de dados conferidos automaticamente. Dá para trocar textos e modelos sem mexer no layout.
- Um único arquivo com o nome da empresa, os contatos e os horários, e uma única função que monta todos os links de orçamento com a mensagem já escrita.
- Um pequeno script que leva os links da página antiga para as páginas novas, sem perder os parâmetros de campanha.
- As cores da marca fixadas num só lugar, com testes que garantem que o texto continua legível sobre elas.

## Decisões
**Página pronta, e JavaScript só onde precisa.** As páginas são geradas prontas na publicação, e só os pedaços clicáveis carregam código. O site fica leve e funciona com uma regra de segurança que proíbe qualquer script de fora.

**O build barra erros de conteúdo.** Se sobrar texto de exemplo ou aparecer um link de WhatsApp que não passou pela função central, a publicação falha. Outra verificação confere o mapa do site e os redirecionamentos.

**Testes antes do código.** Escrevi os testes no navegador, incluindo os de acessibilidade, a partir de cada requisito e antes da implementação.

**Nada vem de terceiros.** As fontes vão junto com o site, então a página não faz nenhuma requisição a outros servidores, e a hospedagem envia os cabeçalhos de segurança.

## Onde está hoje
Está em desenvolvimento.
