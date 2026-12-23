---
lang: es
title: FORJEN
order: 10
area: agents
status: open-source
group: project
category: "Ingeniería con agentes"
tagline: "Pone orden cuando trabajas con muchos agentes de IA y muchos repositorios a la vez."
description: "Salió de proxima-engineering, el repositorio donde tenía las reglas, las skills y los scripts de PROXIMA. Creció tanto que se volvió un monstruo. FORJEN pasó todo eso a un solo programa, y ahora también sirve para otros proyectos."
stack: [Rust, GPUI, PRISM UI]
media: [forjen-overview, forjen-certification, forjen-flow, forjen-runs]
links:
- { name: GitHub, url: "https://github.com/luisfarfan/forjen" }
- { name: Versiones, url: "https://github.com/luisfarfan/forjen/releases" }
facts:
- { label: Versión, value: "v0.13.0" }
- { label: Desktop, value: "0.7.0" }
- { label: Licencia, value: "Apache-2.0" }
- { label: Plataformas, value: "macOS · Linux" }
origin:
- "Llevaba ocho meses programando con agentes de IA y ya tenía como veinte proyectos. Para que todos siguieran las mismas reglas usaba proxima-engineering, un repositorio con las reglas, las skills y los scripts de PROXIMA."
- "En agosto eran 12 scripts. Pero cada problema nuevo terminaba en más scripts: para repartir las skills, para revisar la calidad, para que cinco agentes no corrieran el CI completo a la vez en mi MacBook, que ya no se daba abasto. En diciembre ya eran 163, y solo revisar si todo estaba al día demoraba casi minuto y medio. Era un monstruo."
- "Encima servía solo para PROXIMA. Para mis proyectos personales y para el trabajo tenía otras reglas por separado. Por eso saqué todo lo que era general y lo rehíce como un programa aparte. Eso es FORJEN."
solution:
- "FORJEN hace en un solo programa lo que antes hacían esos scripts. Reparte las reglas, revisa cada cambio, les da turno a los agentes y guarda el historial de todo. Con eso pude borrar unas 11,000 líneas de proxima-engineering, que se quedó con lo que es propio de PROXIMA."
- "Y como ya no depende de PROXIMA, otra organización puede traer sus propias reglas y usar el mismo programa."
powers:
- name: "Lleva tus reglas a todos tus repositorios"
  text: "Escribes las reglas, skills y comandos una sola vez y FORJEN los reparte. En PROXIMA los uso así en unos veinte repositorios. Si editaste un archivo a mano, no te lo pisa, y si una actualización salió mal, la deshaces. Lo personal y lo del trabajo van separados."
- name: "Sabe si el cambio empeoró tu código"
  text: "Compara cada función con cómo estaba antes, aunque la hayan movido, renombrado o partido en varias. Si tu proyecto ya tenía código feo, no te bloquea por eso, solo si lo dejas peor. También detecta código repetido y advertencias que alguien silenció para que no molesten."
- name: "Comprueba que tus tests prueben algo"
  text: "Un test puede salir en verde sin revisar nada. FORJEN mete un error a propósito en una copia de tu proyecto y corre los tests ahí. Si nadie se da cuenta del error, ese resultado no cuenta. También vale que la salida muestre cuántas pruebas corrieron de verdad."
- name: "No repite lo que ya se probó"
  text: "Cada prueba que pasa queda guardada junto con el código exacto que se probó. Si otro agente llega con ese mismo código, usa el resultado y no espera de nuevo. Si cambió algo que esa prueba revisa, se vuelve a correr."
- name: "Pone en fila a los agentes"
  text: "Puedes tener varios agentes trabajando en la misma computadora. Antes de correr algo pesado piden turno, y FORJEN los deja pasar según lo que la máquina aguanta en ese momento. Todo queda en un historial: qué corrió, cuánto demoró y cómo terminó."
- name: "Te muestra en qué se va el tiempo"
  text: "Lee las sesiones de Claude Code y Codex y saca qué se repite, qué falla y qué demora más. No guarda lo que escribiste ni lo que te respondieron. Con esos datos puede proponer cambios a tus skills, pero los aprueba una persona."
architecture:
- "Está hecho en Rust y lo único que necesita es Git. Corre en tu máquina, no manda datos a ningún lado y no usa modelos de IA para revisar."
- "Si un agente quiere subir un límite para que su cambio pase, FORJEN lo reporta y sigue usando el límite anterior."
verified:
- "Lo uso todos los días para hacer PROXIMA. Al 23 de diciembre de 2026, el historial ya tenía más de 39,000 ejecuciones entre mi Mac y los servidores donde corren las pruebas."
- "También lo probé con 20 repositorios de ejemplo y los configuró todos en 2.4 segundos."
limits:
- "Todavía no llega a la versión 1.0 y por ahora solo lo usa una organización."
- "Funciona en Mac con Apple silicon y en Linux. Para Windows no hay."
- "Revisa Python, TypeScript, JavaScript y Rust."
---
