---
title: "Site da ABA Uniformes"
slug: "aba-uniformes"
locale: "pt-br"
category: "Websites"
summary: "Um site-catálogo estático de várias páginas para um fabricante de uniformes, que transforma visitantes em pedidos de orçamento pelo WhatsApp."
role: "Desenvolvedor único"
period: "2026-10 – 2026-10"
client: "ABA Uniformes"
status: "Em desenvolvimento"
stack: ["Astro", "TypeScript", "Tailwind CSS 4", "React (islands)", "Playwright", "axe-core", "Vitest", "Vercel"]
featured: false
order: 12
cover: "../../../assets/work/aba-uniformes/01-hero.webp"
highlights:
  - "Site estático em Astro, com React usado apenas em ilhas interativas"
  - "Catálogo, páginas de modelos e portfólio montados a partir de conteúdo JSON validado por schema"
  - "Todo link de orçamento é montado por um único helper que pré-preenche uma mensagem de WhatsApp"
  - "Testes end-to-end com Playwright + axe, testes de contraste nos design tokens"
  - "Verificações de release para placeholders e SEO; CSP estrita e headers de segurança"
screens:
  - file: "../../../assets/work/aba-uniformes/01-hero.webp"
    caption: "Página inicial, primeira tela no desktop."
  - file: "../../../assets/work/aba-uniformes/03-scroll.webp"
    caption: "Página inicial, terceira tela"
  - file: "../../../assets/work/aba-uniformes/04-scroll.webp"
    caption: "Página inicial, quarta tela"
  - file: "../../../assets/work/aba-uniformes/10-mobile.webp"
    caption: "A mesma página no celular."
    mobile: true
---
## Contexto
Um fabricante de uniformes queria um site de verdade para substituir uma única landing page em WordPress. O único objetivo de negócio é fazer os visitantes pedirem um orçamento pelo WhatsApp. Não há loja, login, backend nem formulário de contato.

## O que construí
- Um site estático de várias páginas: página inicial, um catálogo de uniformes filtrado por segmento, uma página de detalhe por modelo, um portfólio com carrossel, pastas e visualizador de imagens, além das páginas sobre, contato, política de privacidade (LGPD) e 404.
- Content collections em JSON (modelos, portfólio, depoimentos) validadas por schemas, para que o conteúdo do cliente possa mudar sem mexer nos componentes.
- Um único arquivo de configuração para nome da empresa, contatos e horários, e um helper `buildWhatsAppUrl` que monta todos os links de orçamento com uma mensagem pré-preenchida.
- Um pequeno script que redireciona as âncoras da página antiga (como `#modelos`) para as novas rotas e preserva query strings como as tags UTM.
- Design tokens limitados às cores da marca, com testes unitários que verificam as razões de contraste entre texto e fundo.

## Decisões-chave
**Astro com React apenas em ilhas.** Páginas e layouts são `.astro` e são entregues como HTML puro. O React só é carregado onde um componente precisa de interação, o que mantém o JavaScript pequeno e permite que o site rode sob uma política estrita `script-src 'self'`.

**Proteções no build.** Uma varredura de placeholders faz um build de release falhar se sobrar conteúdo de exemplo ou um link de WhatsApp não montado pelo helper. Uma verificação de SEO valida robots, sitemap e redirecionamentos na saída.

**Testes como especificação.** Os testes em Playwright, incluindo verificações de acessibilidade com axe, foram escritos por requisito antes da implementação, junto com testes unitários em Vitest para os helpers puros.

**Fontes auto-hospedadas e uma CSP restrita.** As fontes são empacotadas, então a página não faz requisições a terceiros. O `vercel.json` define a CSP, `nosniff`, uma referrer policy e uma permissions policy.
