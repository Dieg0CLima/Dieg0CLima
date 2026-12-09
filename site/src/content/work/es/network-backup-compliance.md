---
title: "Motor de cumplimiento para backups de red"
slug: "network-backup-compliance"
locale: "es"
category: "Network & Telecom"
summary: "Lee los respaldos de configuración de routers, switches y otros equipos de red de nueve fabricantes y dice qué está expuesto, qué falta proteger y qué firmware está desactualizado."
role: "Desarrollador único"
period: "2026-09 – 2026-09"
client: "FB Consultoria"
status: "En desarrollo"
stack: ["Rust", "axum", "serde", "SQLite (rusqlite)", "Oxidized"]
featured: false
order: 5
highlights:
  - "Entiende la configuración de nueve fabricantes, entre ellos MikroTik, Huawei, Juniper y Cisco"
  - "Le da a cada equipo una nota de seguridad de 0 a 100, con las líneas de la configuración como prueba y las contraseñas ocultas"
  - "Señala el firmware desactualizado comparando con los demás equipos de la flota"
screens: []
---
## Contexto
Los proveedores de red guardan copias de la configuración de sus routers, switches, OLTs y firewalls con Oxidized, una herramienta de respaldo de código abierto. Este servicio es la parte central de un producto de respaldo: agentes instalados en la red de cada cliente le envían las configuraciones que recolectan, y él explica qué significan esas configuraciones para la seguridad y el mantenimiento.

Un respaldo por sí solo solo dice que algo cambió. Quien opera la red quiere saber más. ¿El equipo está expuesto, por ejemplo con acceso sin cifrar (telnet) activado, la contraseña de fábrica en SNMP o la administración abierta a internet? ¿Falta alguna protección básica, como reglas de filtrado en el borde, el reloj sincronizado o control de inicio de sesión? ¿El firmware es viejo? Cada fabricante escribe la configuración a su manera, así que responder eso exige un lector propio para cada uno. Ese análisis tenía que quedar separado del agente que corre en la red de los clientes.

## Lo que hice
Escribí el servicio solo, en Rust.

- Lectores de configuración para nueve fabricantes (MikroTik, Huawei, Juniper, Cisco, A10, Hillstone, FiberHome, Datacom y ZTE), que convierten todo a un formato único de equipo.
- Las reglas de seguridad, para configuraciones peligrosas y para protecciones que faltan. Las líneas encontradas se guardan como prueba, con contraseñas y secretos ocultos, y cada equipo recibe una nota de 0 a 100.
- El inventario de firmware, leído del propio respaldo: modelo del equipo y versión del software.
- Un paquete que contiene solo el formato acordado entre el agente y el servicio central, para que ninguno de los dos cargue la lógica del otro.
- El servicio central, que recibe una configuración y devuelve el análisis, o evalúa toda una flota de equipos. Solo las instalaciones registradas, cada una con su propia clave, pueden usarlo.

## Decisiones
**El análisis en un repositorio separado del agente.** La lectura de configuraciones y las reglas de seguridad pasaron a un proyecto propio. Así, los accesos y secretos del servicio central quedan separados de los del agente, y menos personas necesitan ver ese código.

**Lectores que reciben texto y devuelven datos.** Un lector no depende ni de la red ni de una base de datos. Eso los hace fáciles de probar con configuraciones de ejemplo y permite usarlos de los dos lados, en el agente y en el servicio central.

**Dos formas de decir que un firmware es viejo.** Una compara el equipo con la versión más nueva del mismo fabricante y la misma línea en la misma flota; esa comparación nunca queda desactualizada y es fácil de verificar. La otra usa una lista de versiones recomendadas, mantenida a mano, que detecta el caso en que todos los equipos están en la misma versión vieja. La pantalla muestra la fecha de revisión de esa lista, para que el analista sepa cuánto confiar en ella.

**Una sola nota, calculada en un solo lugar.** Todo el puntaje de seguridad vive en este servicio. La decisión llegó después de que dos pantallas, cada una calculando a su manera la nota del mismo equipo, mostraran notas distintas.

## Dónde está hoy
En desarrollo.
