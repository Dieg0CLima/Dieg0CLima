---
title: "CIOCIRCLE"
slug: "ciocircle"
locale: "es"
category: "Websites"
summary: "Sitio público, área de miembros y back office de administración para una asociación de líderes de TI, con eventos, formularios, galerías y un hub de miembros en crecimiento."
role: "Desarrollador único"
period: "2026-03 – 2026-12"
client: "CIOCIRCLE"
status: "En desarrollo"
stack: ["Nuxt 4", "Vue 3", "TypeScript", "Nuxt UI", "IBM Carbon (web components)", "Ruby on Rails 8.1", "PostgreSQL", "Devise + JWT", "Active Storage / S3", "Kamal"]
featured: true
order: 10
cover: "../../../assets/work/ciocircle/01-home.webp"
highlights:
  - "Sitio público, área de miembros y back office de administración en una app Nuxt y una API Rails"
  - "Formularios basados en plantillas para solicitudes, inscripción a eventos y encuestas"
  - "Login sin contraseña con códigos de un solo uso por e-mail y límites de intentos atómicos"
  - "Entradas QR firmadas con Ed25519, con rotación de claves, revocación y check-in"
  - "Demo estática de todo el sitio en un solo archivo, con una API simulada en el navegador"
screens:
  - file: "../../../assets/work/ciocircle/01-home.webp"
    caption: "Inicio del sitio público."
  - file: "../../../assets/work/ciocircle/02-about.webp"
    caption: "Quiénes somos."
  - file: "../../../assets/work/ciocircle/03-events.webp"
    caption: "Eventos."
  - file: "../../../assets/work/ciocircle/04-event-calendar.webp"
    caption: "Calendario de eventos."
  - file: "../../../assets/work/ciocircle/05-journey.webp"
    caption: "Jornada anual de eventos."
  - file: "../../../assets/work/ciocircle/09-join.webp"
    caption: "Solicitud de membresía con consentimiento LGPD."
  - file: "../../../assets/work/ciocircle/11-admin.webp"
    caption: "Dashboard de administración."
  - file: "../../../assets/work/ciocircle/12-admin-events.webp"
    caption: "Administración: eventos."
  - file: "../../../assets/work/ciocircle/13-admin-surveys.webp"
    caption: "Administración: encuestas."
  - file: "../../../assets/work/ciocircle/14-admin-members.webp"
    caption: "Administración: solicitudes de membresía."
  - file: "../../../assets/work/ciocircle/15-admin-messages.webp"
    caption: "Administración: bandeja de contacto."
  - file: "../../../assets/work/ciocircle/10-login.webp"
    caption: "Login del área de miembros."
---
## Contexto
Una asociación de líderes de TI en Brasil necesitaba una presencia pública y un lugar para gestionar sus actividades. Estas incluyen eventos y jornadas anuales, solicitudes de membresía, galerías de fotos, encuestas y pedidos del media kit. El producto tiene tres caras: un sitio web institucional público, un área de miembros y un back office de administración donde el personal publica contenido y atiende las solicitudes que llegan. Sobre esa base se está construyendo una nueva área "Hub" para iniciativas, organizaciones, invitados y entradas.

## El problema
La actividad de la asociación depende de formularios que cambian seguido: solicitudes de membresía, inscripción y evaluación de eventos, y encuestas. Programar cada uno a mano no daría abasto, así que los formularios tenían que definirse como datos. Luego el Hub elevó la exigencia en seguridad y datos personales. Necesitaba login sin contraseñas, acceso basado en roles para varios perfiles de miembros, entradas firmadas para el check-in y reglas de retención y anonimización para los invitados según la ley de protección de datos de Brasil (LGPD). Todo esto tenía que agregarse sin romper el sitio público, que el plan trata como congelado.

## Qué construí
- El sitio público en Nuxt 4: páginas institucionales, servicios, convenios, eventos con calendario, jornadas, galerías, encuestas, contacto, media kit y solicitud de membresía.
- Un back office de administración para eventos (con inscripciones), galerías y carga de fotos, jornadas, plantillas de formularios, encuestas y respuestas, usuarios, mensajes y pedidos del media kit.
- Una capa de formularios dinámicos (`useDynamicForm` y `FieldRenderer`) guiada por plantillas servidas por la API, con progreso en varios pasos.
- Una API en Rails 8.1 con los namespaces `public`, `auth` y `admin`, controllers delgados, un service por flujo y un envoltorio uniforme `{success, data, meta, errors}`.
- Login sin contraseña con código por e-mail. El código se genera dentro del job en segundo plano y nunca pasa por la cola ni por los logs, con un contador de intentos atómico por e-mail y rate limiting vía rack-attack.
- Funcionalidades del Hub: registro de membresía y de perfil ("Participe"), organizaciones, iniciativas, invitados e invitaciones, entradas con códigos QR y check-in.
- Un registro de auditoría, un outbox transaccional de eventos de dominio y jobs de retención y purga para los datos de invitados.

## Arquitectura
La app Nuxt se comunica con la API Rails solo a través de `useApi`. Envía un JWT de Devise en el header `Authorization` (en allowlist, así que el logout lo revoca), y un middleware de rutas (`guest`, `auth`, `member`, `admin`) protege las páginas. En las rutas del Hub, los composables y las páginas nunca llaman a `$fetch` directamente. Pasan por factories de servicios inyectadas, así que las pruebas pueden sustituirlas por una API falsa.
- **Web:** Nuxt UI y Tailwind v4 para el sitio y la administración. Los web components de IBM Carbon, envueltos en componentes Vue `Hub*`, se usan solo bajo `/hub/*` y para el check-in.
- **API:** PostgreSQL, Solid Queue/Cache/Cable (sin Redis), Pundit para autorización, Active Storage en S3 en producción y disco local en desarrollo.
- **Deploy:** la API se publica como imagen Docker con Kamal y Thruster, con una configuración de staging separada. El repo también tiene un archivo de build de AWS Amplify para la web.

## Decisiones clave
**Formularios como datos, no como páginas.** Los formularios de inscripción, evaluación, solicitud y encuesta son plantillas con secciones y campos almacenadas en la API. Los administradores crean formularios nuevos sin un deploy, y el frontend los renderiza de forma genérica.

**Login solo por código.** El ADR elimina las contraseñas en favor de códigos de seis dígitos por e-mail. Usa un único contador de intentos por e-mail normalizado, reservado antes de comparar para evitar condiciones de carrera, de modo que el endpoint no puede usarse para verificar si un e-mail existe.

**Carbon solo donde vale la pena.** El Hub adopta IBM Carbon a través de sus web components, pero el sitio público y la administración se quedan en Nuxt UI. Esto limita el cambio a las rutas nuevas y deja intacto el sitio existente.

**Payloads de entradas firmados y mínimos.** Las entradas QR usan un formato versionado con JSON canónico y una firma Ed25519, sin datos personales adentro. Toda falla de validación devuelve el mismo error genérico, y la API admite rotación de claves y reemisión masiva.
