---
lang: es
title: REIN
order: 40
area: agents
status: open-source
group: project
category: "Ingeniería con agentes"
tagline: "Mi forma de trabajar con Claude Code y Codex, ya va por la tercera versión."
description: "En las tareas largas, el agente volvía a leer todo a cada rato y gastaba un montón. Con REIN primero mira el código, después lo cambia y al final comprueba que funcione."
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
- "Le daba una tarea larga a un agente y en cada paso volvía a leer todo lo anterior. Mientras más avanzaba, más gastaba. Por eso hice la primera versión de REIN."
- "No me salió a la primera. La usé, le encontré problemas, hice otra, y con esa también. Acá abajo cuento qué pasó con cada una."
versions:
- name: "REIN 1"
  date: "Julio de 2026"
  short: "Cada parte la hacía un agente nuevo, pero daba tantas vueltas que una tarea podía tomar casi dos horas."
  problem: "Un solo agente hacía toda la tarea cargando con todo el historial, y gastaba muchísimo."
  gain: "Cada parte la empezaba un agente nuevo, sin historial encima. Había un plan antes de programar y el que revisaba no era el mismo que escribió el código."
  gap: "Daba demasiadas vueltas. Los revisores casi siempre llegaban al tercer intento y una tarea podía tomar casi dos horas. Además validaba con pruebas unitarias, que a veces pasan aunque el flujo real falle. Terminé hablando directo con Claude, y me funcionaba mejor."
- name: "REIN 2"
  date: "Octubre de 2026"
  short: "Sumé a Codex y a varios agentes a la vez, pero creció demasiado."
  problem: "Hablando directo con Claude iba más rápido, pero perdí los planes, la documentación y el orden. Además quería poder usar otros modelos."
  gain: "Entró Codex, se podía repartir una tarea entre varios agentes y seguir donde se quedó si algo se cortaba. La revisión pasó al final, con el cambio ya completo."
  gap: "Creció demasiado. Tenía el doble de código que la primera y un montón de comandos y opciones que nadie usaba."
- name: "REIN 3"
  date: "Diciembre de 2026"
  short: "Le saqué lo que sobraba, y ya no repite las pruebas que pasaron."
  problem: "Me había vuelto a complicar, con más pasos de los que hacían falta."
  gain: "Le quité una quinta parte del código. Ya no repite las pruebas que pasaron: en un ensayo chico, el revisor bajó de 36 a 12 segundos y encontró el mismo error."
  gap: "Todavía gasta más que dejar al agente solo. A cambio queda anotado qué se revisó, y si alguien cambia el código después, esa aprobación ya no vale."
solution:
- "Le pides algo al agente y, antes de escribir, revisa el código, las pruebas y qué más se puede romper. Si es algo chico, lo hace de frente. Si es delicado, arma un plan y dice cómo va a comprobar cada tarea."
- "Cuando el cambio toca plata, permisos, seguridad o datos, lo revisa otro agente que no lo programó."
capabilities:
- "Si una prueba no llegó a correr, te lo dice y no la cuenta como aprobada."
- "Puede repartir el trabajo entre varios agentes y seguir donde se quedó si algo se corta."
- "Lo que ya se comprobó con el mismo código no se corre de nuevo."
diagrams:
- id: rein-method
  title: "Qué pasa cuando le pides un cambio"
  text: "Un cambio chico lo termina el mismo agente. El camino largo es solo para los delicados."
architecture:
- "Le dice al agente qué tiene que cumplir el resultado y lo deja decidir cómo llegar."
- "Si una prueba pasó o no lo decide un programa. No basta con que el agente diga que sí."
verified:
- "Pedí lo mismo, «agrega soporte para euros», en tres proyectos de ejemplo. En el primero solo había que activar una opción. En el segundo no lo dejó pasar, porque la contabilidad guardaba solo dólares. En el tercero avisó que le faltaba información."
limits:
- "Esas pruebas muestran cómo se comporta, pero no demuestran que siempre sea mejor que trabajar sin REIN."
- "Un revisor también se puede equivocar."
- "Para usar varios agentes necesitas Orca."
---

## Cómo se instala

En Claude Code lo agregas desde el marketplace de plugins. El programa de terminal se instala con `brew install luisfarfan/tools/rein` o `uv tool install rein-agentic-kit`.
