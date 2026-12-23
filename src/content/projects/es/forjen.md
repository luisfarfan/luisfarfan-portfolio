---
lang: es
title: FORJEN
order: 10
area: agents
status: open-source
group: project
category: "Ingeniería con agentes"
tagline: "Para que tus agentes de IA no te saturen la computadora."
description: "Tenía cinco agentes en la misma tarea y cada uno corría todas las pruebas por su cuenta. Mi MacBook ya no se daba abasto. Con FORJEN esperan su turno, y lo que ya se probó no se vuelve a probar."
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
- "Ahora los agentes le piden turno a FORJEN antes de correr algo pesado. Si la máquina aguanta, pasan. Si no, esperan. Y si otro agente ya probó ese mismo código, no lo prueban de nuevo."
- "Las reglas y las skills las escribo una sola vez y FORJEN las lleva a todos los repositorios. Puedo tener las personales y las del trabajo por separado."
capabilities:
- "Compara el código con la versión anterior y te dice qué función empeoró y cómo arreglarla. Así el mismo agente la puede corregir."
- "Reconoce una función aunque la hayas movido o le hayas cambiado el nombre."
- "Si una actualización de las reglas no te gusta, la puedes deshacer."
- "Tiene una app de escritorio donde ves qué está haciendo cada agente y en qué se va el tiempo."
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
- "Lo uso todos los días en PROXIMA. Al 9 de diciembre de 2026 ya había pasado por más de 9,400 ejecuciones."
- "También lo probé con 20 repositorios de ejemplo y los configuró todos en 2.4 segundos."
limits:
- "Todavía no llega a la versión 1.0 y por ahora solo lo usa una organización."
- "Funciona en Mac con Apple silicon y en Linux. Para Windows no hay."
- "Revisa Python, TypeScript, JavaScript y Rust."
---
