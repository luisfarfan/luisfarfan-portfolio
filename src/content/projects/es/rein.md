---
lang: es
title: REIN
order: 40
area: agents
status: open-source
group: project
category: "Ingeniería con agentes"
tagline: "Un método para que los agentes de IA entiendan el código antes de cambiarlo, sin dar vueltas de más."
description: "REIN le da a Claude Code y a Codex una forma ordenada de trabajar: revisar el código antes de tocarlo, planificar si el cambio lo pide, comprobar el resultado y pasar por un revisor cuando hay riesgo."
stack: [Python, Claude Code, Codex, Orca]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/rein-agentic-kit" }
- { name: PyPI, url: "https://pypi.org/project/rein-agentic-kit/" }
facts:
- { label: Versión, value: "3.3.1" }
- { label: Licencia, value: MIT }
- { label: Dependencias, value: "Ninguna" }
- { label: Funciona con, value: "Claude Code · Codex" }
origin:
- "Le pedía una tarea larga a un agente y en cada paso volvía a leer todo lo anterior. Mientras más avanzaba, más gastaba. Hice REIN para ponerle rienda a eso."
- "No me salió a la primera. Voy por la tercera versión, y cada una nació de un problema que dejó la anterior."
versions:
- name: "REIN 1"
  date: "Julio de 2026"
  problem: "Un solo agente hacía toda la tarea y arrastraba todo el historial. Gastaba muchísimo."
  gain: "Cada parte la empezaba un agente nuevo, sin historial encima. Había un plan antes de escribir código y un revisor distinto de quien lo programó."
  gap: "Daba demasiadas vueltas. Los revisores casi siempre llegaban al tercer intento y una tarea podía tomar cerca de dos horas. Encima confiaba en pruebas unitarias, que pueden pasar aunque el flujo real falle. Terminé conversando directamente con el agente, y me funcionaba mejor."
- name: "REIN 2"
  date: "Octubre de 2026"
  problem: "Conversar directamente era más rápido, pero perdía los planes, la documentación y el rastro de lo que se hizo. Y REIN solo funcionaba con Claude."
  gain: "Sumé a Codex. Podía repartir una tarea entre varios agentes y retomarla si algo se cortaba. La revisión pasó al final, cuando el cambio ya está completo."
  gap: "Creció demasiado. Llegó al doble de código que la primera versión, con comandos y opciones que nadie usaba."
- name: "REIN 3"
  date: "Diciembre de 2026"
  problem: "REIN se había vuelto a complicar. Tenía más pasos, comandos y opciones de los que hacían falta."
  gain: "Quité una quinta parte del código y dejé lo que evita errores de verdad. Las pruebas que ya pasaron no se repiten: en un ensayo pequeño, el revisor bajó de 36 a 12 segundos y encontró el mismo error."
  gap: "Todavía gasta más que dejar al agente solo. A cambio, queda registrado qué se revisó, y la aprobación se anula si alguien cambia el código después."
problem:
- "Le pides a un agente «agrega soporte para euros». En un proyecto eso es activar una opción. En otro, la contabilidad solo guarda dólares y el cambio dañaría los números. Si el agente empieza a escribir sin mirar, no va a notar la diferencia."
- "Y cuando termina dice «listo». Pero «listo» a veces significa que las pruebas fallaron, o que ni siquiera llegaron a correr."
solution:
- "Con REIN, el agente primero revisa el código, las pruebas y qué otras partes dependen de lo que va a cambiar. Si el cambio es simple, lo hace. Si es delicado, arma un plan en el que cada tarea tiene su forma de comprobarse."
- "Los cambios que tocan dinero, permisos, seguridad o datos pasan por un segundo agente que no participó en escribirlos. Si después alguien edita uno de esos archivos, la aprobación deja de valer."
capabilities:
- name: "Mira antes de tocar"
  text: "Busca lo que ya existe y qué se rompería, antes de proponer una solución."
- name: "Planes concretos"
  text: "Cada tarea dice qué debe cumplir, de qué depende y qué comando lo demuestra."
- name: "Tres respuestas, no dos"
  text: "Pasó, falló o no se pudo comprobar. Una prueba que no corrió nunca cuenta como aprobada."
- name: "Un revisor distinto"
  text: "Quien revisa no es quien escribió el código."
- name: "Reparte el trabajo"
  text: "Puede coordinar varios agentes en paralelo y retomar donde quedó si algo se interrumpe."
- name: "No repite trabajo"
  text: "Lo que ya se comprobó sobre el mismo código no se vuelve a correr."
diagrams:
- id: rein-method
  title: "El camino de un cambio"
  text: "No todos los cambios recorren todo. Uno pequeño se resuelve en la conversación actual. Uno delicado termina con una revisión independiente."
architecture:
- name: "El mínimo proceso posible"
  text: "Cada paso tiene que justificar su lugar. Si no evita un error real, lo quito."
- name: "Objetivos, no guiones"
  text: "Le dice al agente qué debe cumplirse y le deja decidir cómo hacerlo."
- name: "Lo importante no se deja a criterio"
  text: "Si una prueba pasó o no lo decide un programa, no la opinión del agente."
verified:
- name: "El mismo pedido, tres proyectos"
  text: "Probé «agrega soporte para euros» en tres proyectos de ejemplo. En uno bastó con activar una opción. En otro lo dejó bloqueado, porque la contabilidad solo guardaba dólares. En el tercero avisó que faltaba información para saberlo."
limits:
- "Esos casos muestran cómo se comporta. No demuestran que siempre sea mejor que trabajar sin REIN."
- "Un revisor también puede pasar por alto un error."
- "Para coordinar varios agentes necesita Orca."
---

## Cómo se instala

En Claude Code se agrega desde el marketplace de plugins. El programa de terminal se instala con `brew install luisfarfan/tools/rein` o `uv tool install rein-agentic-kit`.
