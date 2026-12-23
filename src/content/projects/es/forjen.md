---
lang: es
title: FORJEN
order: 10
area: agents
status: open-source
group: project
category: "Ingeniería con agentes"
tagline: "Pone orden cuando varios agentes de IA programan a la vez en tus proyectos."
description: "FORJEN es una herramienta de terminal para quien programa con varios agentes de IA a la vez. Pone en fila las pruebas para que no saturen tu máquina, reparte las mismas reglas a todos tus proyectos y revisa que ningún cambio empeore el código."
stack: [Rust, GPUI, PRISM UI]
cover: forjen-overview
media: [forjen-live, forjen-certification, forjen-flow, forjen-runs]
links:
- { name: GitHub, url: "https://github.com/luisfarfan/forjen" }
- { name: Versiones, url: "https://github.com/luisfarfan/forjen/releases" }
facts:
- { label: Versión, value: "v0.13.0" }
- { label: Desktop, value: "0.7.0" }
- { label: Licencia, value: "Apache-2.0" }
- { label: Plataformas, value: "macOS · Linux" }
origin:
- "Llevaba ocho meses construyendo con agentes de IA y ya tenía unos veinte proyectos. Cada uno estaba bien hecho. El desorden estaba en todo lo que los rodeaba."
- "En una sola tarea trabajaban cinco agentes, y cada uno corría el CI completo por su cuenta. Mi MacBook no se daba abasto. Tenía unas reglas para mis proyectos personales y otras para el trabajo, las skills de los agentes estaban mal repartidas y el CI/CD, disperso en cada repositorio. Publicar se volvió complicado."
- "Yo avanzaba demasiado rápido para esa forma de trabajar. De ahí nació FORJEN."
problem:
- "Un agente no sabe que hay otros cuatro en la misma máquina. Lanza todas las pruebas aunque otro acabe de pasarlas con el mismo código, y la computadora se satura."
- "Tampoco sabe qué reglas sigues en tus otros proyectos. Y cuando te dice que terminó, te toca averiguar si dejó el código mejor o peor que antes."
solution:
- "Con FORJEN, los agentes piden turno. Las pruebas pesadas hacen fila según lo que la máquina aguanta, y lo que ya se probó con el mismo código no se repite."
- "Las reglas y las skills se escriben una vez y se reparten a todos tus repositorios. Lo personal y lo del trabajo pueden ir por separado."
- "Al final compara cada cambio con la versión anterior. Si algo empeoró, te dice qué función fue y cómo corregirla, y el mismo agente puede arreglarlo."
capabilities:
- name: "Pone orden entre agentes"
  text: "Cuando varios agentes trabajan en la misma máquina, hacen cola para correr las pruebas pesadas en vez de saturarla."
- name: "Recuerda lo que ya pasó"
  text: "Si el código no cambió, no repite las pruebas. Si cambió una línea, las vuelve a pedir."
- name: "Las mismas reglas en todos tus repositorios"
  text: "Defines un estándar una vez y lo repartes. Puedes deshacer cualquier actualización."
- name: "Compara antes y después"
  text: "Reconoce una función aunque la hayas movido, renombrado o dividido."
- name: "Explica cómo arreglarlo"
  text: "Cada aviso señala la función, cuánto medía antes, cuánto mide ahora y qué hacer."
- name: "Tiene app de escritorio"
  text: "FORJEN Desktop muestra qué se está revisando, qué falló y en qué se va el tiempo."
diagrams:
- id: forjen-queue
  title: "Cinco agentes, una sola máquina"
  text: "Antes, cada agente corría el CI completo por su cuenta. Ahora todos le piden turno a FORJEN, que mira cuánta capacidad queda y deja pasar solo lo que la máquina aguanta."
- id: forjen-verify
  title: "De un cambio a una respuesta"
  text: "<code>forjen verify</code> es un solo comando con tres respuestas posibles: el cambio está bien, el cambio empeoró algo, o no se pudo revisar. La tercera importa: «no pude comprobarlo» nunca se cuenta como «está bien»."
architecture:
- name: "Un programa, nada más"
  text: "Está hecho en Rust y solo necesita Git. No usa servidores, no envía datos y no llama a ningún modelo de IA."
- name: "No pone notas"
  text: "Un «78 de 100» no te dice qué hacer. FORJEN señala problemas concretos, uno por uno."
- name: "Nadie se cambia las reglas"
  text: "Si un cambio intenta subir un límite para poder pasar, FORJEN lo reporta. Manda la regla que ya estaba aprobada."
verified:
- name: "Uso diario"
  text: "Hasta el 9 de diciembre de 2026 había supervisado más de 9,400 ejecuciones en la primera organización que lo adoptó."
- name: "Rápido de instalar en muchos repositorios"
  text: "En una prueba con 20 repositorios de ejemplo, configurarlos todos tomó 2.4 segundos."
limits:
- "Todavía no llega a la versión 1.0 y lo usa una sola organización."
- "Funciona en Mac con Apple silicon y en Linux. No hay versión para Windows."
- "Analiza Python, TypeScript, JavaScript y Rust."
---
