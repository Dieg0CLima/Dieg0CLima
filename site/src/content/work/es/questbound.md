---
title: "Questbound"
slug: "questbound"
locale: "es"
category: "Side projects"
summary: "Una mesa virtual de escritorio para juegos de rol, offline-first y plugin-first, con un núcleo en Rust, mods en sandbox y multijugador por LAN."
role: "Desarrollador único"
period: "2026-06 – 2026-10"
status: "En desarrollo"
stack: ["Rust", "Tauri 2", "Vue 3", "TypeScript", "SQLite", "QuickJS (rquickjs)", "PixiJS", "Tokio / WebSockets", "JSON Schema", "Vitest"]
featured: true
order: 16
cover: "../../../assets/work/questbound/01-home.webp"
highlights:
  - "Núcleo autoritativo en Rust con un protocolo generado a partir de un único JSON Schema"
  - "Los mods corren en un sandbox de QuickJS con permisos por extensión y consentimiento del usuario"
  - "Una base de datos SQLite por campaña, con migraciones versionadas, backup y exportación"
  - "Multijugador por LAN sobre WebSockets con enlaces de invitación que expiran y pueden revocarse"
  - "Fichas de personaje guiadas por datos; Tormenta20 y Cairn incluidos como módulos de sistema"
screens:
  - file: "../../../assets/work/questbound/01-home.webp"
    caption: "Inicio: continuar la última campaña, tareas pendientes, campañas."
  - file: "../../../assets/work/questbound/02-campaign-overview.webp"
    caption: "Vista general de la campaña."
  - file: "../../../assets/work/questbound/03-scene-board.webp"
    caption: "Editor de escenas: grilla, tokens, niebla de guerra."
  - file: "../../../assets/work/questbound/04-scene.webp"
    caption: "Una escena durante el juego."
  - file: "../../../assets/work/questbound/05-character-wizard.webp"
    caption: "Creación de personaje, guiada por el módulo de sistema."
  - file: "../../../assets/work/questbound/06-character-sheet.webp"
    caption: "Ficha de personaje."
  - file: "../../../assets/work/questbound/07-mods.webp"
    caption: "Mods: los módulos de sistema son plugins."
  - file: "../../../assets/work/questbound/08-light-theme.webp"
    caption: "Tema claro."
  - file: "../../../assets/work/questbound/09-high-contrast.webp"
    caption: "Tema de alto contraste."
  - file: "../../../assets/work/questbound/10-mobile-overview.webp"
    caption: "Layout angosto."
    mobile: true
  - file: "../../../assets/work/questbound/11-mobile-scene.webp"
    caption: "Escena en un layout angosto."
    mobile: true
---
## Contexto
Questbound es una mesa virtual (VTT) de escritorio para dirigir campañas de juegos de rol de mesa: un game master hospeda una sesión, los jugadores se unen y todos comparten escenas, tokens, fichas de personaje, diarios, compendios y chat. Es mi propio proyecto personal. Las reglas del producto son que la app debe poder usarse por completo sin internet y sin mods, mientras que los sistemas de juego, las automatizaciones y la UI adicional llegan como extensiones.

## El problema
La mayoría de las VTTs o bien mantienen el núcleo pequeño y empujan todo hacia plugins de la comunidad con poco aislamiento, o bien tienen un único sistema de juego fijo en el código. Yo quería un núcleo pequeño y estable en el que los sistemas de juego fueran solo módulos, y donde un mod de terceros no pudiera leer ni cambiar silenciosamente datos a los que nunca se le dio acceso. Los documentos de diseño enumeran las restricciones: offline-first, datos de campaña que pertenecen al usuario y que este puede exportar, extensibilidad segura con contratos versionados y buen rendimiento en hardware modesto.

## Qué construí
- Un shell de escritorio en Tauri 2 con Vue 3, con una biblioteca de campañas, un espacio de trabajo de campaña (escenas, fichas, diarios, compendio, chat, sesión, módulos) y una barra de título personalizada.
- Ciclo de vida de las campañas: crear, abrir, archivar, restaurar, clonar, hacer backup y exportar, con cada campaña almacenada en su propio archivo SQLite.
- Un runtime de fichas: definiciones registradas por módulos, instancias, valores derivados, reglas de validación y un asistente declarativo de creación de personajes.
- Un runtime de mods que embebe QuickJS, con un SDK `quest.*` (tokens, escenas, compendio, tiradas, eventos) y hooks y superficies de UI.
- Una biblioteca de módulos: instalación desde un `.zip` local o una URL HTTPS con un hash SHA-256, con activación y consentimiento por campaña.
- Multijugador por LAN: el host es autoritativo y aplica reglas basadas en roles para la propiedad de los tokens, los comandos exclusivos del GM y la niebla de guerra.
- Escenas 2D con PixiJS, incluida niebla de guerra en la que el fondo del mapa se enmascara en el host antes de llegar a los jugadores.
- Dos módulos de sistema en repos separados: Cairn (fichas, reglas, contenido de demostración) y Tormenta20 (atributos por compra de puntos, 14 clases, 17 razas, asistente de creación).

## Arquitectura
Un workspace de Cargo contiene el núcleo autoritativo (`crates/core`), los dos módulos oficiales incorporados (campañas y fichas), el runtime de mods (`crates/modding`) y el host y el cliente multijugador (`crates/multiplayer`). La app Vue se comunica con el núcleo solo a través de un SDK en TypeScript (`packages/sdk`). Ambos lados usan tipos generados a partir de `schemas/core-protocol.schema.json`.
- **UI → núcleo:** IPC de Tauri que transporta mensajes tipados `CoreCommand`/`CoreResult`. Los errores están tipados con `code`, `message` y `details`.
- **Núcleo → mods:** un hilo actor es dueño del runtime de QuickJS, y quienes llaman envían solicitudes por un canal y reciben las respuestas en un oneshot.
- **Host ↔ clientes:** un protocolo WebSocket (`ClientFrame`/`HostFrame`) mantenido aparte del protocolo del núcleo. El host filtra lo que recibe cada rol y difunde eventos de dominio.
- **Persistencia:** una base de datos SQLite por campaña, versionada con `PRAGMA user_version` y un registro de migraciones.

## Decisiones clave
**Protocolo del núcleo schema-first.** Un único JSON Schema genera tanto los contratos en Rust como el protocolo en TypeScript, y un script de verificación falla cuando divergen (ADR 0005). El protocolo de red del multijugador se mantiene fuera del generador a propósito, para que pueda cambiar a su propio ritmo (ADR 0010).

**Mods en sandbox con permisos denegados por defecto.** Los mods declaran capacidades, pero declararlas no otorga nada. El usuario da su consentimiento al habilitar el mod, y cada llamada al SDK verifica permisos indexados por la identidad de la extensión, que el script no puede cambiar (ADRs 0003, 0022).

**SQLite por campaña.** La campaña es la unidad de aislamiento, backup y portabilidad, y los datos del usuario viven fuera del bundle de la app, así que reinstalar nunca borra campañas (ADRs 0002, 0009, 0020).

**Fallar de forma cerrada en la niebla de guerra.** Para los jugadores en una escena con niebla, el host recompone el PNG del mapa con los píxeles no revelados en negro. Si no puede enmascarar la imagen, se niega a enviarla en lugar de enviar la original (ADR 0018).

**Invitaciones con secretos, expiración y revocación.** Los enlaces de invitación llevan un token de 64 caracteres que se verifica en el handshake. Revocar una invitación desconecta a los jugadores que entraron con ella, mientras que reconectarse dentro del período de gracia no requiere token (ADRs 0019, 0024).
