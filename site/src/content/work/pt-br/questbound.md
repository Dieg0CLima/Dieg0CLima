---
title: "Questbound"
slug: "questbound"
locale: "pt-br"
category: "Side projects"
summary: "Um virtual tabletop desktop para RPG, offline-first e plugin-first, com núcleo em Rust, mods em sandbox e multiplayer em LAN."
role: "Desenvolvedor único"
period: "2026-06 – 2026-10"
status: "Em desenvolvimento"
stack: ["Rust", "Tauri 2", "Vue 3", "TypeScript", "SQLite", "QuickJS (rquickjs)", "PixiJS", "Tokio / WebSockets", "JSON Schema", "Vitest"]
featured: true
order: 16
cover: "../../../assets/work/questbound/01-home.webp"
highlights:
  - "Núcleo autoritativo em Rust com um protocolo gerado a partir de um único JSON Schema"
  - "Mods rodam em um sandbox QuickJS com permissões por extensão e consentimento do usuário"
  - "Um banco de dados SQLite por campanha, com migrações versionadas, backup e exportação"
  - "Multiplayer em LAN via WebSockets com links de convite que expiram e podem ser revogados"
  - "Fichas de personagem orientadas a dados; Tormenta20 e Cairn entregues como módulos de sistema"
screens:
  - file: "../../../assets/work/questbound/01-home.webp"
    caption: "Início: continuar a última campanha, tarefas pendentes, campanhas."
  - file: "../../../assets/work/questbound/02-campaign-overview.webp"
    caption: "Visão geral da campanha."
  - file: "../../../assets/work/questbound/03-scene-board.webp"
    caption: "Editor de cenas: grid, tokens, névoa de guerra."
  - file: "../../../assets/work/questbound/04-scene.webp"
    caption: "Uma cena durante o jogo."
  - file: "../../../assets/work/questbound/05-character-wizard.webp"
    caption: "Criação de personagem, guiada pelo módulo de sistema."
  - file: "../../../assets/work/questbound/06-character-sheet.webp"
    caption: "Ficha de personagem."
  - file: "../../../assets/work/questbound/07-mods.webp"
    caption: "Mods: os módulos de sistema são plugins."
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
O Questbound é um virtual tabletop (VTT) desktop para conduzir campanhas de RPG de mesa: um mestre hospeda uma sessão, os jogadores entram e todos compartilham cenas, tokens, fichas de personagem, diários, compêndios e chat. É um projeto pessoal meu. As regras do produto são que o app precisa ser totalmente utilizável sem internet e sem mods, enquanto sistemas de jogo, automações e UI extra entram como extensões.

## O problema
A maioria dos VTTs ou mantém o núcleo pequeno e empurra tudo para plugins da comunidade com pouco isolamento, ou fixa um único sistema de jogo no código. Eu queria um núcleo pequeno e estável em que os sistemas de jogo fossem apenas módulos, e em que um mod de terceiros não pudesse ler ou alterar silenciosamente dados aos quais nunca recebeu acesso. Os documentos de design listam as restrições: offline-first, dados de campanha pertencentes ao usuário e exportáveis por ele, extensibilidade segura com contratos versionados e bom desempenho em hardware modesto.

## O que construí
- Um shell desktop em Tauri 2 com Vue 3, com uma biblioteca de campanhas, um espaço de trabalho de campanha (cenas, fichas, diários, compêndio, chat, sessão, módulos) e uma barra de título personalizada.
- Ciclo de vida das campanhas: criar, abrir, arquivar, restaurar, clonar, fazer backup e exportar, com cada campanha armazenada em seu próprio arquivo SQLite.
- Um runtime de fichas: definições registradas por módulos, instâncias, valores derivados, regras de validação e um assistente declarativo de criação de personagem.
- Um runtime de mods que embute o QuickJS, com um SDK `quest.*` (tokens, cenas, compêndio, rolagens, eventos) e hooks e superfícies de UI.
- Uma biblioteca de módulos: instalação a partir de um `.zip` local ou de uma URL HTTPS com hash SHA-256, com ativação e consentimento por campanha.
- Multiplayer em LAN: o host é autoritativo e aplica regras baseadas em papéis para posse de tokens, comandos exclusivos do mestre e névoa de guerra.
- Cenas 2D com PixiJS, incluindo névoa de guerra em que o fundo do mapa é mascarado no host antes de chegar aos jogadores.
- Dois módulos de sistema em repositórios separados: Cairn (fichas, regras, conteúdo de demonstração) e Tormenta20 (atributos por compra de pontos, 14 classes, 17 raças, assistente de criação).

## Arquitetura
Um workspace Cargo contém o núcleo autoritativo (`crates/core`), os dois módulos oficiais embutidos (campanhas e fichas), o runtime de mods (`crates/modding`) e o host e o cliente de multiplayer (`crates/multiplayer`). O app Vue conversa com o núcleo apenas por meio de um SDK em TypeScript (`packages/sdk`). Os dois lados usam tipos gerados a partir de `schemas/core-protocol.schema.json`.
- **UI → núcleo:** IPC do Tauri transportando mensagens tipadas `CoreCommand`/`CoreResult`. Os erros são tipados com `code`, `message` e `details`.
- **Núcleo → mods:** uma thread de ator é dona do runtime QuickJS, e quem chama envia requisições por um channel e recebe as respostas em um oneshot.
- **Host ↔ clientes:** um protocolo WebSocket (`ClientFrame`/`HostFrame`) mantido separado do protocolo do núcleo. O host filtra o que cada papel recebe e faz broadcast dos eventos de domínio.
- **Persistência:** um banco de dados SQLite por campanha, versionado com `PRAGMA user_version` e um log de migrações.

## Decisões-chave
**Protocolo do núcleo schema-first.** Um único JSON Schema gera tanto os contratos em Rust quanto o protocolo em TypeScript, e um script de verificação falha quando eles divergem (ADR 0005). O protocolo de rede do multiplayer fica fora do gerador de propósito, para que possa mudar no seu próprio ritmo (ADR 0010).

**Mods em sandbox com permissões negadas por padrão.** Os mods declaram capacidades, mas declarar não concede nada. O usuário dá o consentimento ao habilitar o mod, e toda chamada do SDK verifica permissões indexadas pela identidade da extensão, que o script não pode alterar (ADRs 0003, 0022).

**SQLite por campanha.** A campanha é a unidade de isolamento, backup e portabilidade, e os dados do usuário ficam fora do bundle do app, de modo que reinstalar nunca apaga campanhas (ADRs 0002, 0009, 0020).

**Falhar fechado na névoa de guerra.** Para jogadores em uma cena com névoa, o host recompõe o PNG do mapa com os pixels não revelados pintados de preto. Se não conseguir mascarar a imagem, ele se recusa a enviá-la em vez de enviar a original (ADR 0018).

**Convites com segredos, expiração e revogação.** Os links de convite carregam um token de 64 caracteres verificado no handshake. Revogar um convite desconecta os jogadores que entraram com ele, enquanto reconectar dentro do período de carência não exige token (ADRs 0019, 0024).
