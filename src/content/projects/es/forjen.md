---
lang: es
title: FORJEN
order: 10
area: agents
status: open-source
group: project
category: "Ingeniería con agentes"
tagline: "Revisa cada cambio que hacen tus agentes de IA y te avisa si malogró tu código."
description: "Un agente te dice «listo, los tests pasaron», pero no sabes si dejó el código peor o si esos tests prueban algo. FORJEN lo comprueba. También pone en fila a los agentes para que no saturen tu máquina y lleva las mismas reglas a todos tus repositorios."
stack: [Rust, GPUI, PRISM UI]
cover: forjen-live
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
- "Llevaba ocho meses programando con agentes de IA y ya tenía como veinte proyectos. Los proyectos estaban bien, pero todo lo demás era un desorden: el CI/CD disperso, las skills mal repartidas, unas reglas para lo personal y otras para el trabajo."
- "Lo peor era cuando ponía cinco agentes en una tarea. Cada uno corría el CI completo sin saber que los otros estaban haciendo lo mismo, y mi MacBook no se daba abasto. Iba demasiado rápido para seguir trabajando así, y por eso hice FORJEN."
solution:
- "FORJEN es un programa que instalas en tu computadora. No escribe código ni usa IA: mide lo que cambió, lo compara con lo que había y corre las pruebas. Cuando un agente termina, ejecuta <code>forjen verify</code> y recibe algo así:"
demo: |
  $ forjen verify
  forjen verify: FAIL
    - 1 finding(s) the change introduced

  Findings this change introduced:
    x src/pricing.py:4  apply_pricing
      cyclomatic 19 (limit 15), was 2 and within the limit

  Checks:
    ok   test   passed in 0.3s, output shows 84 unit(s) of work

  How to fix:
    return early for the cases that end the function…
demoText: "En este ejemplo los tests pasaron, pero la función se enredó muchísimo: antes tenía 2 caminos posibles y ahora tiene 19. Por eso el cambio no pasa. El agente lee la respuesta, lo corrige y recién ahí te lo entrega."
powers:
- name: "Sabe si el cambio empeoró tu código"
  text: "Compara cada función con cómo estaba antes, aunque la hayan movido, renombrado o partido en varias. Si tu proyecto ya tenía código feo, no te bloquea por eso, solo si lo dejas peor. También detecta código repetido y advertencias que alguien silenció para que no molesten."
- name: "Comprueba que tus tests prueben algo"
  text: "Un test puede salir en verde sin revisar nada. FORJEN mete un error a propósito en una copia de tu proyecto y corre los tests ahí. Si nadie se da cuenta del error, ese resultado no cuenta. También vale que la salida muestre cuántas pruebas corrieron de verdad."
- name: "No repite lo que ya se probó"
  text: "Cada prueba que pasa queda guardada junto con el código exacto que se probó. Si otro agente llega con ese mismo código, usa el resultado y no espera de nuevo. Si cambió algo que esa prueba revisa, se vuelve a correr."
- name: "Pone en fila a los agentes"
  text: "Puedes tener varios agentes trabajando en la misma computadora. Antes de correr algo pesado piden turno, y FORJEN los deja pasar según lo que la máquina aguanta en ese momento. Todo queda en un historial: qué corrió, cuánto demoró y cómo terminó."
- name: "Lleva tus reglas a todos tus repositorios"
  text: "Escribes las reglas, skills y comandos una sola vez y FORJEN los reparte. En PROXIMA los uso así en unos veinte repositorios. Si editaste un archivo a mano, no te lo pisa, y si una actualización salió mal, la deshaces. Lo personal y lo del trabajo van separados."
- name: "Te muestra en qué se va el tiempo"
  text: "Lee las sesiones de Claude Code y Codex y saca qué se repite, qué falla y qué demora más. No guarda lo que escribiste ni lo que te respondieron. Con esos datos puede proponer cambios a tus skills, pero los aprueba una persona."
diagrams:
- id: forjen-queue
  title: "Cómo se turnan los agentes"
  text: "FORJEN mira cuánta capacidad le queda a la máquina antes de dejar pasar al siguiente."
- id: forjen-verify
  title: "Cómo revisa un cambio"
  text: "Con <code>forjen verify</code> sabes si el cambio está bien o si empeoró algo. Si no lo pudo revisar, también te lo dice y no lo da por aprobado."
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
