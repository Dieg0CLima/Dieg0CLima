Implemente o site de portfólio diegoclima.com.br a partir do design aprovado que está na pasta `portfolio-design-handoff/` (a pasta fica na raiz do repositório; ao terminar, remova-a do build ou mova para `docs/design/`).

## Leia primeiro, nesta ordem
1. `portfolio-design-handoff/README.md` (mapa dos arquivos).
2. `portfolio-design-handoff/content/brief.md`: brief original. A seção 2 (regras de conteúdo) é lei. A seção 6 tem o texto final dos 16 estudos de caso.
3. `portfolio-design-handoff/tokens/tokens.json` e `tokens.css`: tokens dos temas escuro e claro.
4. `portfolio-design-handoff/reference/html/*.html` e `reference/screens/*.png`: o design pronto, por página, em escuro/claro e desktop/mobile. É a referência visual; reproduza com fidelidade. Abra os PNG para comparar.
5. `portfolio-design-handoff/content/case-studies.json`: os 16 estudos de caso já extraídos do brief (metadados, destaques, telas e o corpo em Markdown).

## Stack e restrições
- Astro 7, saída estática (`output: 'static'`), TypeScript, CSS puro com custom properties (use `tokens.css`). Sem framework de UI e sem Tailwind. JS só onde indispensável (tema, menu mobile, lightbox); tudo o mais deve funcionar sem JS.
- Fontes IBM Plex Sans (400/600/700) e IBM Plex Mono (400) self-hosted a partir de `assets/fonts/` (woff2 já incluídos). `font-display: swap`, com preload da fonte principal.
- Conteúdo em Content Collections: um arquivo Markdown por estudo de caso em `src/content/work/<slug>.md`, com frontmatter validado por schema Zod (title, slug, category, summary, role, period, client?, status?, live?, stack[], featured, order, cover?, highlights[], screens[{file, caption, mobile?}]). (Nota posterior: esses arquivos foram gerados uma vez a partir de `content/case-studies.json`; hoje o conteúdo é editado direto em `site/src/content/work/<locale>/<slug>.md`, nos 3 idiomas, e o script de importação foi removido. O JSON deste handoff está desatualizado e não é fonte.)
- Imagens: copie `assets/screenshots/<slug>/*.webp` para `src/assets/work/<slug>/` e use `astro:assets` (`<Image>`/`<Picture>`) com width/height, `loading="lazy"` (exceto a capa acima da dobra) e `sizes` corretos. A capa e a galeria usam as imagens listadas em `cover` e `screens`.
- Domínio: `https://diegoclima.com.br` (campo `site` do Astro, `public/CNAME`). Deploy no GitHub Pages por workflow (`withastro/action` + `actions/deploy-pages`).

## Páginas e rotas
- `/` Home: hero, "Selected work" (6 destaques nesta ordem: olt-system, noc-zabbix-map, mcd-telecom-site, ciocircle, over-pilates, questbound), About, "From the OLT to the NOC", Principles (bloco de terminal), Tech stack, Contact, Footer com as luzes de status.
- `/work/` índice dos 16 casos agrupados por categoria (Network & Telecom, Business platforms, Websites, Side projects), com links de salto e contagem.
- `/work/<slug>/` estudo de caso: breadcrumb, título, resumo, linha de fatos (Role, Period, e Client/Status/Live só se existirem), chips de stack, capa, caixa de Highlights, seções do corpo, galeria "Screens" com legendas e lightbox, navegação anterior/próximo. Casos sem screenshots omitem capa e galeria.
- `/404`.
- Header sticky com nav (Work, About, Stack, Contact) e botão de tema; abaixo de 760px vira botão de menu.

## Componentes (siga `reference/html/components-*.html`)
Header/nav (+ mobile), theme toggle, botões, work card (com e sem capa; os sem capa usam a capa tipográfica com diagrama de fibra), facts row, chips, highlights box, frame de screenshot (desktop e mobile), galeria, lightbox, pipeline, bloco de terminal, stack rows, pager, footer. Crie como componentes `.astro` em `src/components/`.

## Comportamento
- Tema: segue o SO (`prefers-color-scheme`) com toggle manual persistido em `localStorage`. Um script inline mínimo no `<head>` aplica `data-theme` antes da pintura (sem flash). O botão alterna e atualiza `aria-label`.
- Lightbox: use `<dialog>` nativo; abre ao clicar numa miniatura (cada miniatura é um `<button>`), fecha com Esc e no botão, navega com ← → e botões, mostra contador e legenda, devolve o foco ao elemento de origem, trava a rolagem do body. Sem JS, a miniatura deve ser um link para a imagem grande.
- Animações (fluxo tracejado, pulso, cursor) só com CSS e desligadas em `prefers-reduced-motion: reduce`.
- Hover/focus: veja os estados em `components-*`. Foco visível com o token `--focus`, alvos de toque ≥ 44px.

## Regras de conteúdo (do brief, seção 2; não negociáveis)
- Não invente nada: métricas, resultados, depoimentos, clientes, logos, datas, cargos, links ou contatos.
- Contato é só o GitHub (https://github.com/Dieg0CLima). Sem e-mail, telefone, LinkedIn ou formulário.
- O B2G Sales CRM é anônimo: nunca mostre cliente/marca e ele não tem screenshots.
- Mostre "Captured locally with fictitious data" na galeria.
- Se algo no texto parecer errado, SINALIZE no relatório final em vez de reescrever.

## Qualidade e SEO
- HTML semântico, `lang="en"`, skip link, um único `<h1>` por página, landmarks, alt descritivo nas imagens de conteúdo (as capas e telas descrevem o produto; use a legenda) e `alt=""` nas decorativas, SVGs decorativos com `aria-hidden`.
- Contraste WCAG AA nos dois temas (a página `tokens.html` lista os pares; no tema claro o verde de sucesso só pode ser texto sobre o fundo da página ou da superfície, não sobre a camada de card).
- `<title>` e meta description por página, canonical, Open Graph e Twitter card (imagem 1200×630 gerada a partir da capa de cada caso e de uma imagem padrão), `sitemap`, `robots.txt`, favicon derivado do avatar (`assets/avatar.jpg`). Sem analytics e sem cookies.
- Performance: CSS crítico inline, sem JS bloqueante, imagens responsivas, sem layout shift. Meta: Lighthouse ≥ 95 em Performance, Accessibility, Best Practices e SEO, em Home, Work e um caso com galeria.

## Verificação antes de terminar (obrigatória)
1. `npm run build` sem erros e `astro check` limpo.
2. Com Playwright/Chromium, tire screenshots de Home, Work, `/work/olt-system/`, `/work/crm-b2g/` e `/404` em 1440 e 390 px, nos temas escuro e claro, e compare com `reference/screens/*.png`. Corrija divergências de layout, espaçamento e tipografia. Salve em `preview/`.
3. Teste o lightbox (abrir, navegar, Esc, foco), o toggle de tema (persistência, sem flash) e o menu mobile.
4. axe-core via Playwright sem violações sérias/críticas; Lighthouse local com as metas acima. Reporte os números reais.
5. Varredura de conteúdo: confirme que cada página mostra só dados do brief e que os 16 casos existem.
6. Valide links internos (sem 404) e que todas as imagens listadas em `screens` e `cover` carregam.

## Git
- Branch `site-v1`, commits pequenos. Não faça push em `main` nem abra PR sem eu pedir.
- No fim, entregue: árvore de arquivos, screenshots, métricas do Lighthouse/axe e uma lista do que ficou de fora ou foi sinalizado (incluindo qualquer divergência do design).
