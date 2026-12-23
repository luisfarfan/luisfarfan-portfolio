---
lang: es
title: REIN
order: 40
area: agents
status: open-source
group: project
category: "Ingeniería con agentes"
tagline: "Lleva un pedido hasta un cambio revisado, con uno o con varios agentes de IA."
description: "Le pides algo a Claude Code o a Codex y REIN se encarga de que primero entienda el código, arme un plan si hace falta, lo reparta entre varios agentes y pase por un revisor que no lo escribió."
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
  problem: "Un solo agente hacía toda la tarea cargando con todo el historial, y gastaba muchísimo."
  gain: "Cada parte la empezaba un agente nuevo, sin historial encima. Había un plan antes de programar y el que revisaba no era el mismo que escribió el código."
  gap: "Daba demasiadas vueltas. Los revisores casi siempre llegaban al tercer intento y una tarea podía tomar casi dos horas. Además validaba con pruebas unitarias, que a veces pasan aunque el flujo real falle. Terminé hablando directo con Claude, y me funcionaba mejor."
- name: "REIN 2"
  date: "Octubre de 2026"
  problem: "Hablando directo con Claude iba más rápido, pero perdí los planes, la documentación y el orden. Encima, Claude iba en 77% de su límite de la semana y Codex apenas en 15%, y la primera versión no sabía usar Codex."
  gain: "Entró Codex, se podía repartir una tarea entre varios agentes y seguir donde se quedó si algo se cortaba. La revisión pasó al final, con el cambio ya completo."
  gap: "Creció demasiado. Tenía el doble de código que la primera y un montón de comandos y opciones que nadie usaba."
- name: "REIN 3"
  date: "Diciembre de 2026"
  problem: "Me había vuelto a complicar, con más pasos de los que hacían falta."
  gain: "Le quité una quinta parte del código. Ya no repite las pruebas que pasaron: en un ensayo chico, el revisor bajó de 36 a 12 segundos y encontró el mismo error."
  gap: "Todavía gasta más que dejar al agente solo. A cambio queda anotado qué se revisó, y si alguien cambia el código después, esa aprobación ya no vale."
solution:
- "REIN tiene dos partes. Una son las instrucciones que leen los agentes: cómo investigar, cómo planear, cuándo pedir ayuda y cómo revisar. La otra es un programa que comprueba lo que ellos dicen que hicieron, porque un agente te puede decir «listo» sin haber corrido ni una prueba."
- "La mayoría de cambios los hace un solo agente en la misma conversación. Cuando el trabajo es grande, REIN toma el plan, abre un agente para cada parte y sigue hasta terminar, aunque yo no esté mirando. Lo que nunca hace es publicar. Eso lo decido yo."
powers:
- name: "Primero entiende el problema"
  text: "Antes de escribir, el agente mira el código, las pruebas y qué otras partes usan lo que va a tocar. Si queda una duda que puede cambiar la solución, la resuelve antes de programar."
- name: "Arma un plan que se puede comprobar"
  text: "Cada tarea dice qué tiene que cumplir, de cuál depende y con qué comando se prueba. REIN lee el plan antes de empezar y lo frena si una tarea no está clara o depende de otra que no existe."
- name: "Reparte el trabajo entre Claude Code y Codex"
  text: "Cada parte se hace en su propia copia del código, para que no se pisen. Las que dependen de otra esperan su turno. REIN mira cuánto te queda de cada cuenta y elige con cuál seguir. Si se cierra la terminal, después continúa donde se quedó."
- name: "Te pregunta cuando no sabe"
  text: "Si un agente tiene una duda o una tarea sigue fallando después de varios intentos, REIN se detiene ahí y espera tu respuesta. No la inventa."
- name: "Distingue un error tuyo de uno de la máquina"
  text: "Si la prueba falló por el código, un agente lo corrige. Si falló porque la base de datos estaba apagada, no manda a nadie a arreglar código que estaba bien."
- name: "Lo revisa alguien que no lo escribió"
  text: "Si el cambio toca plata, permisos, seguridad o datos, otro agente lo lee completo y puede pedir correcciones. Hay un límite de vueltas, porque en la primera versión eso no terminaba nunca."
- name: "La aprobación vale para ese código"
  text: "Queda guardado qué archivos se revisaron y cómo estaban. Si alguien cambia algo después, la aprobación deja de valer y hay que revisar otra vez."
- name: "Se da cuenta si alguien hizo trampa"
  text: "Si un agente cambió la configuración con la que lo iban a evaluar, se saltó los controles del repositorio o escribió en otro proyecto, REIN no le acepta la tarea."
architecture:
- "Es Python y no instala nada más. Trabaja con proyectos en Python, JavaScript, TypeScript, Rust y Go."
- "A los agentes les dice a dónde llegar y los deja decidir cómo. Lo que no se puede dejar a criterio de una IA, como si una prueba pasó o si la aprobación sigue vigente, lo decide el programa."
verified:
- "Hasta el 9 de diciembre de 2026 había terminado con REIN 116 cambios en seis repositorios de PROXIMA. En el camino quedaron guardadas 1,571 comprobaciones, con las que pasaron y las que fallaron."
- "También pedí lo mismo, «agrega soporte para euros», en tres proyectos de ejemplo. En el primero solo había que activar una opción. En el segundo no lo dejó pasar, porque la contabilidad guardaba solo dólares. En el tercero avisó que le faltaba información."
limits:
- "Todavía no puedo demostrar que siempre sea mejor que trabajar sin REIN. En un cambio chico, un agente solo también llega."
- "El revisor también se puede equivocar."
- "Detecta si un agente se salió de lo suyo cuando termina la tarea, pero no se lo impide mientras trabaja."
- "Para usar varios agentes a la vez necesitas Orca."
---

## Cómo se instala

En Claude Code lo agregas desde el marketplace de plugins. El programa de terminal se instala con `brew install luisfarfan/tools/rein` o `uv tool install rein-agentic-kit`.
