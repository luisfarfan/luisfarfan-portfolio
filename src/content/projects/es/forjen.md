---
lang: es
title: FORJEN
order: 10
area: agents
status: open-source
group: project
category: "Ingeniería con agentes"
tagline: "Mantiene en orden todo lo que programan mis agentes de IA, en todos mis repositorios a la vez."
description: "Pone las mismas reglas en cada proyecto, revisa que ningún cambio los deje peor y reparte la computadora entre los agentes. De todo eso guarda el historial, y con esos datos se van mejorando las reglas."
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
- "Encima servía solo para PROXIMA. Para mis proyectos personales y para el trabajo tenía otras reglas por separado. Por eso saqué todo lo que era general, lo ordené y lo rehíce como un programa aparte. Eso es FORJEN. Después pude borrar unas 11,000 líneas de proxima-engineering, que se quedó con lo que es propio de PROXIMA."
solution:
- "Cuando un agente abre uno de mis repositorios, FORJEN ya dejó ahí las reglas y las skills que le tocan. El agente programa y, antes de correr algo pesado, pide turno. Cuando termina, FORJEN compara su cambio con lo que había antes y, si lo dejó peor, no pasa. Si pasa, queda anotado qué código exacto se probó, para no probarlo otra vez."
- "Todo eso deja un historial, y de ahí sale qué se repite, qué se cae y en qué se pierde el tiempo. Con esos datos pruebo un cambio en las reglas, y si funciona lo reparto otra vez a todos los repositorios. Ahí empieza de nuevo la vuelta."
powers:
- name: "Lleva tus reglas a todos tus repositorios"
  text: "Escribes las reglas, skills y comandos una sola vez, dices qué repositorio recibe cada cosa y FORJEN los reparte. Antes de tocar nada te muestra qué va a cambiar. Si editaste un archivo a mano, no te lo pisa, y si una actualización salió mal, la deshaces."
- name: "Ordena lo que ya tienes"
  text: "No hay que empezar de cero. FORJEN recorre tus carpetas, encuentra las reglas y skills que ya usas con Claude Code o Codex y te ayuda a juntarlas. Cada organización queda aparte, así que lo personal no se mezcla con lo del trabajo."
- name: "Sabe si el cambio empeoró tu código"
  text: "Compara cada función con cómo estaba antes, aunque la hayan movido, renombrado o partido en varias. Si tu proyecto ya tenía código feo, no te bloquea por eso, solo si lo dejas peor. También detecta código repetido y advertencias que alguien silenció para que no molesten."
- name: "Comprueba que tus tests prueben algo"
  text: "Un test puede salir en verde sin revisar nada. FORJEN mete un error a propósito en una copia de tu proyecto y corre los tests ahí. Si nadie se da cuenta del error, ese resultado no cuenta. En las funciones más delicadas puede meter muchos errores, uno por uno, y decirte cuáles se escaparon."
- name: "No repite lo que ya se probó"
  text: "Cada prueba que pasa queda guardada junto con el código exacto que se probó. Si otro agente llega con ese mismo código, usa el resultado y no espera de nuevo. Si cambió algo que esa prueba revisa, se vuelve a correr."
- name: "Reparte la computadora entre los agentes"
  text: "Mira cuánta memoria, procesador y disco quedan libres y deja pasar solo lo que entra. Los demás esperan en fila, y puedes darle prioridad a lo urgente. Si tienes otras máquinas, juntas su historial y las manejas desde la misma terminal."
- name: "Te explica por qué se cayó algo"
  text: "Si una prueba falló, dice si fue el código, el tiempo límite o que la máquina se quedó sin memoria. Si un proceso se murió a la mitad, limpia lo que ese proceso dejó corriendo."
- name: "Te muestra todo en vivo"
  text: "Tiene una app de escritorio donde ves qué está haciendo cada agente, en qué copia del código, qué pruebas corre y si su cambio ya llegó a producción. Desde ahí también puedes pausar la fila o cancelar algo."
- name: "Encuentra en qué se va el tiempo"
  text: "Lee las sesiones de Claude Code y Codex y el historial de pruebas, y saca qué se repite, qué falla y qué demora más. No guarda lo que escribiste ni lo que te respondieron."
- name: "Prueba las mejoras antes de quedárselas"
  text: "Anotas qué quieres mejorar y FORJEN compara el antes y el después. En PROXIMA ya tengo 19 de esos experimentos: nueve se quedaron, cinco los descarté y cinco siguen abiertos. Con las skills hace algo parecido: puede proponer un cambio, pero lo publica una persona."
architecture:
- "Es un solo programa hecho en Rust. Corre en tu máquina, no necesita servidor ni manda datos a ningún lado, y para revisar el código no usa IA. Con las mismas reglas, el mismo código siempre recibe la misma respuesta."
- "Si un agente quiere subir un límite para que su cambio pase, FORJEN lo reporta y sigue usando el límite anterior. Tampoco puede aprobar los comandos que FORJEN va a correr. Eso lo hace una persona."
verified:
- "Lo uso todos los días para hacer PROXIMA. Al 23 de diciembre de 2026, el historial ya tenía más de 39,000 ejecuciones entre mi Mac y los servidores donde corren las pruebas."
- "También lo probé con 20 repositorios de ejemplo y los configuró todos en 2.4 segundos."
limits:
- "Todavía no llega a la versión 1.0 y por ahora solo lo usa una organización."
- "Funciona en Mac con Apple silicon y en Linux. Para Windows no hay."
- "Revisa Python, TypeScript, JavaScript y Rust."
---
