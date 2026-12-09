# Handoff: diegoclima.com.br portfolio

Design aprovado do site, pronto para o Claude Code implementar (Astro 7 estático, GitHub Pages).

## Estrutura
- `PROMPT.md`: prompt para o Claude Code.
- `reference/html/`: o design de cada tela em HTML+CSS estático (abre direto no navegador; fontes e imagens locais).
  - `home-*`, `work-*`, `case-with-screenshots-*` (OLT System), `case-without-screenshots-*` (B2G Sales CRM), `404-*`
  - sufixos: `-desktop-dark|light` (1440), `-mobile-dark|light` (390), `-mobile-dark-menu-open`
  - `tokens.html`, `components-desktop-dark|light`, `components-mobile-dark`, `lightbox.html`
  - Para ver as telas mobile, redimensione a janela para ~390px (o layout é fluido; o menu colapsa em ≤760px).
- `reference/screens/`: PNG de página inteira de cada tela (a referência visual a igualar).
- `tokens/tokens.json` e `tokens/tokens.css`: tokens dos dois temas, tipografia, espaçamento, raios, sombras, breakpoints.
- `content/brief.md`: brief original (fonte única de conteúdo). `content/case-studies.json`: os 16 casos extraídos.
- `assets/`: fontes IBM Plex (woff2), avatar e todas as screenshots (`assets/screenshots/<slug>/*.webp`, 1440×900 / 390 / 420).
- `canvas-source/`: fonte do canvas do Claude Design (`.dc.html` + `canvas.json`). Só abre no editor do Claude Design; serve de arquivo. Inclui também as peças do perfil do GitHub.

## Observações de design (para quem implementa)
- Tokens acrescentados ao brief: `--layerH` (hover de card) e `--focus` (anel de foco).
- Tema claro: o verde `--ok` (#198038) só passa 4.5:1 sobre `--bg0`/`--bg1`, não sobre `--layer`.
- Cards sem screenshot usam uma capa tipográfica (caminho `~/work/<slug>`, diagrama de fibra e a primeira tecnologia).
- Só dois casos foram desenhados como página completa (OLT System e B2G Sales CRM); os outros 14 usam o mesmo modelo.

## No repositório
- Movido de `portfolio-design-handoff/` para `docs/design/` depois da implementação (branch `site-v1`).
- `reference/screens/*.png` (27 MB) não é versionado (`.gitignore`); o resto é. As screenshots em `assets/` são os mesmos arquivos de `site/src/assets/work/`.
- O conteúdo dos casos é editado direto em `site/src/content/work/<locale>/<slug>.md` (pt-br, en, es). Os JSON de `content/` deste handoff só serviram para gerar a primeira versão desses arquivos; o importador (`site/content-src/` e `npm run import-content`) foi removido porque regeraria o conteúdo antigo por cima do atual. Não use `content/case-studies.json` como fonte.
