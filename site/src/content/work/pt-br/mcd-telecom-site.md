---
title: "Site de provedor de internet regional e montador de planos"
slug: "mcd-telecom-site"
locale: "pt-br"
category: "Websites"
summary: "Site público de um provedor de fibra regional: planos por estado, montador de planos com adicionais que encaminha para o WhatsApp, mapa de cobertura e landing pages de campanha."
role: "Desenvolvedor único"
period: "2024-09 – 2026-11"
client: "MCD Telecom"
status: "Em produção"
live: "https://mcdtelecom.com.br"
stack: ["Vue 3", "Vite", "PrimeVue", "Tailwind CSS", "Pinia", "Leaflet", "Docker", "Nginx", "GitHub Actions"]
featured: true
order: 9
cover: "../../../assets/work/mcd-telecom-site/01-hero.webp"
highlights:
  - "Montador de planos: escolha um plano, adicione serviços de valor agregado, veja o total mensal"
  - "Envia o plano escolhido, os adicionais e o total para o WhatsApp como mensagem pré-preenchida"
  - "Mapa de cobertura das cidades atendidas construído com Leaflet e GeoJSON"
  - "Consentimento de cookies que carrega o gerenciador de tags só após o opt-in"
  - "Imagem Docker publicada no GHCR a cada push na main"
screens:
  - file: "../../../assets/work/mcd-telecom-site/01-hero.webp"
    caption: "Página inicial, primeira tela no desktop."
  - file: "../../../assets/work/mcd-telecom-site/02-scroll.webp"
    caption: "Página inicial, segunda tela"
  - file: "../../../assets/work/mcd-telecom-site/03-scroll.webp"
    caption: "Página inicial, terceira tela"
  - file: "../../../assets/work/mcd-telecom-site/04-scroll.webp"
    caption: "Página inicial, quarta tela"
  - file: "../../../assets/work/mcd-telecom-site/10-mobile.webp"
    caption: "A mesma página no celular."
    mobile: true
---
## Contexto
Um provedor de internet por fibra regional vende planos residenciais e empresariais em várias cidades de mais de um estado. O site é onde as pessoas verificam a cobertura, comparam planos e iniciam uma venda, que a equipe comercial depois fecha pelo WhatsApp.

## O que construí
- Um site single-page em Vue 3 + Vite com páginas inicial, da empresa, de serviços, empresarial e jurídicas.
- Um seletor de cidade e estado apoiado em uma store Pinia. Os planos são carregados de arquivos JSON por estado, então cada região mostra seu próprio catálogo e seus preços.
- Um montador de planos: os cards de plano abrem um diálogo em que o visitante adiciona serviços de valor agregado (adicionais). O diálogo mostra o total mensal com os adicionais e monta uma mensagem de WhatsApp listando o plano, os serviços incluídos, os adicionais escolhidos e o total estimado.
- Um mapa de cobertura com Leaflet que plota as cidades atendidas a partir de um arquivo GeoJSON, com marcadores e popups personalizados.
- Landing pages de campanha em `/lp` (uma landing page de fibra, reconstruída depois) e uma página de evento de inauguração. O widget de chat do site fica oculto nessas rotas para que as páginas mantenham o foco.
- Um banner de cookies com categorias. O script do gerenciador de tags de analytics só é injetado depois que o visitante aceita essa categoria.
- Um Dockerfile que serve o build com Nginx e um workflow do GitHub Actions que faz o build e o push da imagem para o GHCR a cada push na `main` e em tags de versão.

## Decisões-chave
**WhatsApp como checkout.** As vendas são fechadas por pessoas, então o site não recebe pedidos. Ele envia uma mensagem estruturada com tudo de que o vendedor precisa: plano, adicionais e total estimado.

**JSON estático por estado em vez de um backend.** Planos e cobertura mudam raramente, então são entregues como arquivos JSON buscados por região. Isso mantém o site como um bundle estático servido pelo Nginx.

**Consentimento antes do rastreamento.** Os scripts de analytics não estão no HTML inicial. Eles só são carregados após o opt-in pelo banner de cookies.
