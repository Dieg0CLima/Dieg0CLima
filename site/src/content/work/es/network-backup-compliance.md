---
title: "Motor de cumplimiento para backups de red"
slug: "network-backup-compliance"
locale: "es"
category: "Network & Telecom"
summary: "Un servicio en Rust que parsea backups de configuración de equipos de red de nueve fabricantes y devuelve cumplimiento de seguridad y estado de firmware a agentes locales."
role: "Desarrollador único"
period: "2026-09 – 2026-09"
client: "FB Consultoria"
status: "En desarrollo"
stack: ["Rust", "axum", "serde", "SQLite (rusqlite)", "Oxidized"]
featured: false
order: 5
highlights:
  - "Parsers de configuración para nueve fabricantes: MikroTik, Huawei, Juniper, Cisco, A10 y otros"
  - "Análisis de cumplimiento de configuraciones inseguras y protecciones faltantes, con puntaje de 0 a 100"
  - "Inventario de firmware leído del propio backup, comparado con el resto de la flota"
  - "Autenticación con token por instalación, con tokens hasheados y comparación en tiempo constante"
screens: []
---
## Contexto
Los proveedores de red respaldan la configuración en ejecución de sus routers, switches, OLTs y firewalls con Oxidized. Este servicio es la parte central de un producto de backup: los agentes en las instalaciones de los clientes le envían las configuraciones que recolectan, y él explica qué significan esas configuraciones para la seguridad y el mantenimiento.

## El problema
Un backup de configuración en bruto solo te dice que algo cambió. Los operadores también quieren saber si un equipo está expuesto (telnet activado, comunidad SNMP por defecto, gestión accesible desde la WAN), si le faltan protecciones básicas (sin regla de descarte en el borde, sin NTP, sin AAA) y si su firmware está desactualizado. Cada fabricante escribe su configuración de forma distinta, así que ese análisis necesita un parser real para cada uno. Esta lógica es la parte más valiosa del producto, así que tenía que vivir separada del agente que corre en las instalaciones de los clientes.

## Qué construí
- **`fb-backup-parse-intel`:** funciones puras sobre el texto de configuración, con parsers para MikroTik RouterOS, Huawei, Juniper, Cisco, A10, Hillstone, FiberHome, Datacom y ZTE, todos mapeados a un único modelo `Device`.
- **Motor de cumplimiento:** reglas para configuraciones inseguras y para protecciones faltantes. Las líneas que coinciden se guardan como evidencia con contraseñas, secretos y comunidades SNMP ocultados, y cada equipo recibe un puntaje de 0 a 100.
- **Inventario de firmware:** lee el modelo de hardware y la versión de software del backup. Un equipo se considera desactualizado frente a la versión más reciente del mismo fabricante y la misma línea de release en la flota, o frente a una línea base curada que muestra su fecha de revisión.
- **`fb-backup-contract`:** un crate solo de tipos compartido por el agente y la central, para que ninguno de los dos lados cargue la lógica del otro.
- **`fb-backup-central-api` (axum):** `POST /v1/analyze`, `POST /v1/assess-fleet` y un health check, detrás de headers de ID de instalación y token. Las instalaciones se registran en SQLite mediante un CLI de administración.

## Arquitectura
Es un workspace de Cargo con tres crates. El crate de parsers no tiene dependencias de red, git ni base de datos, así que el agente local todavía puede usarlo como dependencia git. El servicio HTTP no tiene estado, salvo la tabla de instalaciones. La clasificación de cambios (qué cambió en un diff) volvió al motor local, y la central se encarga del análisis de la configuración completa y de la evaluación de firmware a nivel de flota.

## Decisiones clave
**Separar el análisis del repositorio del agente.** El parseo y el cumplimiento pasaron a tener su propio repo, así que los secretos de deploy y los accesos del servicio central se mantienen aparte de los del agente, y menos personas necesitan ver el código de parseo.

**Parsers como funciones puras.** Recibir texto y devolver un `Device` hace que los parsers sean fáciles de probar con configuraciones de ejemplo y reutilizables en ambos lados de la separación.

**Dos definiciones de "firmware desactualizado".** Comparar contra la propia flota nunca queda obsoleto y es fácil de verificar. Una línea base curada detecta el caso en que todos los equipos están en la misma versión vieja, y la UI muestra la fecha de revisión de la línea base para que los analistas sepan cuánto confiar en ella.

**Un solo motor de cumplimiento.** Todo el puntaje de postura vive en este motor, después de que dos pantallas que puntuaban el mismo equipo por separado mostraran calificaciones contradictorias.
