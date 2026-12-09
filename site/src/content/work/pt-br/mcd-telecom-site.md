---
title: "Site de provedor de internet regional e montador de planos"
slug: "mcd-telecom-site"
locale: "pt-br"
category: "Websites"
summary: "O site de um provedor de fibra regional, onde o visitante vê se há cobertura na cidade dele, monta o plano com adicionais e manda o pedido pronto para o WhatsApp da equipe de vendas."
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
  - "O visitante monta o plano com adicionais, vê o total do mês e envia tudo para o WhatsApp numa mensagem pronta"
  - "Cada estado mostra os próprios planos e preços"
  - "Os scripts de análise de visitas só carregam depois que o visitante aceita os cookies"
screens:
  - file: "../../../assets/work/mcd-telecom-site/01-hero.webp"
    caption: "Página inicial, primeira tela no desktop."
  - file: "../../../assets/work/mcd-telecom-site/02-scroll.webp"
    caption: "Página inicial, segunda tela."
  - file: "../../../assets/work/mcd-telecom-site/03-scroll.webp"
    caption: "Página inicial, terceira tela."
  - file: "../../../assets/work/mcd-telecom-site/04-scroll.webp"
    caption: "Página inicial, quarta tela."
  - file: "../../../assets/work/mcd-telecom-site/10-mobile.webp"
    caption: "A mesma página no celular."
    mobile: true
---
## Contexto
Um provedor de internet por fibra regional vende planos para casas e empresas em várias cidades, em mais de um estado. O site é onde a pessoa confere se o provedor atende a cidade dela, compara os planos e começa a compra. A venda em si quem fecha é a equipe comercial, pelo WhatsApp.

## O que eu fiz
Construí o site sozinho, em Vue 3.

- As páginas inicial, da empresa, de serviços, para empresas e as páginas legais.
- A escolha de cidade e estado. Os planos e os preços mudam conforme a região escolhida.
- O montador de planos: ao abrir um plano, o visitante soma serviços extras e vê o total do mês. O site monta uma mensagem de WhatsApp com o plano, o que ele inclui, os adicionais escolhidos e o total estimado.
- O mapa de cobertura com as cidades atendidas, com marcadores e janelas de informação próprios.
- Páginas de campanha (uma delas, de fibra, foi refeita depois) e uma página para o evento de inauguração. Nelas, a janela de chat do site fica escondida para não tirar o foco.
- O aviso de cookies por categoria.
- A publicação automática: cada atualização na versão principal do código gera um pacote pronto para colocar no ar.

## Decisões
**O site prepara a conversa, e o vendedor fecha.** Quem fecha a venda é uma pessoa, então o site não recebe pedidos. Ele entrega ao vendedor uma mensagem com o plano, os adicionais e o total estimado, e o vendedor não precisa perguntar de novo o que o cliente escolheu.

**Planos em arquivos, sem servidor.** Planos e cobertura mudam pouco. Por isso ficam em arquivos de dados por estado, que o site busca conforme a região. O site continua sendo só um conjunto de arquivos prontos, simples de hospedar.

**Análise de visitas só com consentimento.** O código de análise de visitas não vem na página. Ele só é carregado depois que o visitante aceita essa categoria no aviso de cookies.

## Onde está hoje
Está no ar em mcdtelecom.com.br.
