---
title: "CIOCIRCLE"
slug: "ciocircle"
locale: "pt-br"
category: "Websites"
summary: "Site, área de membros e painel administrativo de uma associação de líderes de TI, onde a equipe cria os próprios formulários e controla a entrada nos eventos com ingresso em QR code."
role: "Desenvolvedor único"
period: "2026-03 – 2026-12"
client: "CIOCIRCLE"
status: "Em desenvolvimento"
stack: ["Nuxt 4", "Vue 3", "TypeScript", "Nuxt UI", "IBM Carbon (web components)", "Ruby on Rails 8.1", "PostgreSQL", "Devise + JWT", "Active Storage / S3", "Kamal"]
featured: true
order: 10
cover: "../../../assets/work/ciocircle/01-home.webp"
highlights:
  - "A equipe cria formulários novos de inscrição, candidatura e pesquisa sem precisar de programador"
  - "Login sem senha, com um código enviado por e-mail"
  - "Ingressos em QR code com assinatura digital e sem nenhum dado pessoal dentro"
screens:
  - file: "../../../assets/work/ciocircle/01-home.webp"
    caption: "Página inicial do site público."
  - file: "../../../assets/work/ciocircle/02-about.webp"
    caption: "Sobre."
  - file: "../../../assets/work/ciocircle/03-events.webp"
    caption: "Eventos."
  - file: "../../../assets/work/ciocircle/04-event-calendar.webp"
    caption: "Calendário de eventos."
  - file: "../../../assets/work/ciocircle/05-journey.webp"
    caption: "Jornada anual de eventos."
  - file: "../../../assets/work/ciocircle/09-join.webp"
    caption: "Candidatura de associação, com o consentimento pedido pela LGPD."
  - file: "../../../assets/work/ciocircle/11-admin.webp"
    caption: "Painel administrativo."
  - file: "../../../assets/work/ciocircle/12-admin-events.webp"
    caption: "Admin: eventos."
  - file: "../../../assets/work/ciocircle/13-admin-surveys.webp"
    caption: "Admin: pesquisas."
  - file: "../../../assets/work/ciocircle/14-admin-members.webp"
    caption: "Admin: solicitações de associação."
  - file: "../../../assets/work/ciocircle/15-admin-messages.webp"
    caption: "Admin: mensagens recebidas pelo contato."
  - file: "../../../assets/work/ciocircle/10-login.webp"
    caption: "Login da área de membros."
---
## Contexto
A CIOCIRCLE é uma associação de líderes de TI no Brasil. Ela precisava de um site e de um lugar para tocar o dia a dia: eventos e jornadas anuais, pedidos de associação, galerias de fotos, pesquisas e pedidos de mídia kit. O projeto tem um site público, uma área para os membros e um painel onde a equipe publica conteúdo e responde ao que chega. Em cima disso está sendo construído o Hub, uma área nova para iniciativas, organizações, convidados e ingressos.

Quase tudo na associação passa por formulário, e os formulários mudam o tempo todo: candidatura, inscrição em evento, avaliação, pesquisa. Programar cada um à mão não ia acompanhar esse ritmo. O Hub trouxe uma exigência maior com segurança e dados pessoais: login sem senha, vários perfis de membro com acessos diferentes, ingressos que não pudessem ser falsificados e regras para guardar, anonimizar e apagar os dados dos convidados, como pede a LGPD, a lei brasileira de proteção de dados. E nada disso podia mexer no site público, que estava fechado para mudanças enquanto o Hub era construído.

## O que eu fiz
Faço o projeto sozinho, do servidor à tela.

- O site público em Nuxt 4: sobre, serviços, convênios, eventos com calendário, jornadas, galerias, pesquisas, contato, mídia kit e candidatura.
- O painel administrativo para eventos e inscrições, galerias e fotos, jornadas, modelos de formulário, pesquisas e respostas, usuários e mensagens.
- Os formulários montados a partir de modelos guardados no servidor, com várias etapas e barra de progresso.
- O servidor em Ruby on Rails, com áreas separadas para o público, o login e a administração.
- O login por código enviado por e-mail. O código não fica gravado em fila nem em log, e há limite de tentativas.
- As funções do Hub: cadastro de membro e perfil, organizações, iniciativas, convites, ingressos em QR code e check-in na entrada.
- O registro de quem fez o quê, e tarefas automáticas que apagam os dados dos convidados quando o prazo de guarda vence.
- Uma demonstração do site inteiro que abre sem servidor, com dados de mentira.

## Decisões
**Formulário é dado, não página.** Inscrição, avaliação, candidatura e pesquisa são modelos com seções e campos guardados no servidor. A equipe cria um formulário novo pelo painel, e o site desenha qualquer um deles do mesmo jeito. Não é preciso publicar uma versão nova do site.

**Tirar as senhas.** Optei por entrar só com um código de seis dígitos mandado por e-mail. Existe um único contador de tentativas por e-mail, reservado antes da conferência, então duas tentativas ao mesmo tempo não driblam o limite. Assim, ninguém consegue usar o login para descobrir se um e-mail está cadastrado.

**O design novo só na área nova.** O Hub usa o IBM Carbon, um conjunto de componentes visuais da IBM. O site público e o painel continuam com o que já tinham. Assim a mudança fica restrita às telas novas e o site existente não é tocado.

**Ingresso assinado e sem dado pessoal.** O QR code do ingresso leva uma assinatura digital, então não dá para fabricar um ingresso falso, e não carrega nome, e-mail nem documento. Qualquer ingresso inválido recebe a mesma mensagem genérica, e as chaves de assinatura podem ser trocadas com reemissão de todos os ingressos de uma vez.

## Onde está hoje
Está em desenvolvimento. O site público, a área de membros e o painel estão construídos, e o Hub está sendo construído em cima deles.
