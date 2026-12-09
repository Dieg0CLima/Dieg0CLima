---
title: "Questbound"
slug: "questbound"
locale: "pt-br"
category: "Side projects"
summary: "Uma mesa virtual de RPG para computador, que funciona sem internet e em que cada sistema de jogo é uma extensão."
role: "Desenvolvedor único"
period: "2026-06 – present"
status: "Em desenvolvimento"
stack: ["Rust", "Tauri 2", "Vue 3", "TypeScript", "SQLite", "QuickJS (rquickjs)", "PixiJS", "Tokio / WebSockets", "JSON Schema", "Vitest"]
featured: true
order: 16
cover: "../../../assets/work/questbound/01-home.webp"
highlights:
  - "Uma extensão só acessa o que o usuário autorizou ao ativá-la"
  - "Cada campanha é um arquivo próprio, fácil de copiar, guardar e levar para outro computador"
  - "Tormenta20 e Cairn já rodam como módulos de sistema, com fichas e regras próprias"
screens:
  - file: "../../../assets/work/questbound/01-home.webp"
    caption: "Início: continuar a última campanha, tarefas pendentes, campanhas."
  - file: "../../../assets/work/questbound/02-campaign-overview.webp"
    caption: "Visão geral da campanha."
  - file: "../../../assets/work/questbound/03-scene-board.webp"
    caption: "Editor de cenas: grade, peças no mapa e névoa de guerra."
  - file: "../../../assets/work/questbound/04-scene.webp"
    caption: "Uma cena durante o jogo."
  - file: "../../../assets/work/questbound/05-character-wizard.webp"
    caption: "Criação de personagem, guiada pelo módulo do sistema de jogo."
  - file: "../../../assets/work/questbound/06-character-sheet.webp"
    caption: "Ficha de personagem."
  - file: "../../../assets/work/questbound/07-mods.webp"
    caption: "Extensões: os sistemas de jogo também são extensões."
  - file: "../../../assets/work/questbound/08-light-theme.webp"
    caption: "Tema claro."
  - file: "../../../assets/work/questbound/09-high-contrast.webp"
    caption: "Tema de alto contraste."
  - file: "../../../assets/work/questbound/10-mobile-overview.webp"
    caption: "Layout estreito."
    mobile: true
  - file: "../../../assets/work/questbound/11-mobile-scene.webp"
    caption: "Cena em um layout estreito."
    mobile: true
---
## Contexto
O Questbound é um projeto pessoal. A ideia veio de um amigo, e o desenvolvimento é meu. No RPG de mesa, um grupo joga junto uma história: o mestre conduz a narrativa, e cada jogador interpreta um personagem, seguindo as regras de um sistema de jogo. O Questbound é uma mesa virtual, um programa que leva essa mesa para o computador. O mestre abre uma sessão, os jogadores entram, e todos compartilham as cenas com o mapa e as peças, as fichas de personagem, as anotações da campanha e o chat.

As mesas virtuais que existem costumam ir para um de dois lados. Ou deixam quase tudo para extensões da comunidade, que rodam com pouco controle sobre o que podem fazer, ou trazem um único sistema de jogo preso no código. A proposta é um meio-termo: um núcleo pequeno e estável, em que cada sistema de jogo é só um módulo, e em que uma extensão de terceiros não consegue ler nem mudar o que não recebeu permissão para ver. O projeto também tem algumas regras desde o começo. O app tem que funcionar sem internet e sem nenhuma extensão instalada, os dados da campanha são do usuário e saem com ele, e o programa precisa rodar bem em computador modesto.

## O que eu fiz
Faço tudo sozinho: o núcleo em Rust, a interface em Vue 3 e o app de computador em Tauri.

- A biblioteca de campanhas: criar, abrir, arquivar, clonar, fazer backup e exportar.
- As fichas de personagem definidas pelos módulos, com valores calculados, regras de validação e um assistente de criação de personagem.
- O sistema de extensões, com uma biblioteca para instalar módulos de um arquivo ou de um endereço na web. O app confere a integridade do arquivo baixado, e cada campanha ativa e autoriza seus módulos.
- O jogo em rede local: o computador do mestre é quem manda, e ele aplica as regras de quem pode mover cada peça e o que só o mestre pode fazer.
- As cenas em 2D, com névoa de guerra: a parte do mapa que os jogadores ainda não descobriram.
- Dois sistemas de jogo como módulos separados: Cairn, um RPG de regras curtas, e Tormenta20, um RPG brasileiro, este com 14 classes, 17 raças, atributos por compra de pontos e um assistente de criação.

## Decisões
**Extensões só fazem o que o usuário liberou.** Uma extensão diz do que precisa, mas pedir não dá acesso a nada. O usuário autoriza ao ativá-la, e toda chamada que ela faz é conferida contra essa autorização. O app sabe qual extensão fez cada chamada, então uma extensão não consegue se passar por outra para ganhar mais acesso.

**Campanhas fáceis de guardar e levar.** Cada campanha tem o próprio banco de dados, guardado fora da pasta do programa. Isso facilita backup e troca de computador, e reinstalar o app nunca apaga uma campanha.

**O que está escondido não chega aos jogadores.** Antes de mandar a imagem de uma cena para os jogadores, o computador do mestre pinta de preto o que ainda está escondido. Se por algum motivo não conseguir pintar, ele não manda a imagem. Mandar o mapa original revelaria tudo.

**As duas metades do app não se desencontram.** As duas partes do app, o núcleo em Rust e a interface em TypeScript, são escritas em linguagens diferentes. As mensagens que elas trocam seguem um formato descrito num arquivo só, e uma verificação automática avisa quando um dos lados sai desse formato. Assim, uma mudança de um lado não quebra o outro sem que alguém perceba.

**Convites que expiram.** O link de convite para uma sessão expira e pode ser revogado. Revogar um convite desconecta quem entrou com ele.

## Onde está hoje
Está em desenvolvimento e, por enquanto, só passou por testes internos. Os dois sistemas de jogo já funcionam como módulos, e o jogo em rede local já roda com convites. O plano é lançar.
