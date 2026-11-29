---
lang: es
title: REIN
order: 20
status: open-source
group: project
featured: false
category: "Ingeniería con agentes"
description: "Una caja de herramientas de código abierto para planificar, coordinar y revisar cambios de software hechos con agentes."
stack:
- Python
- Claude Code
- Codex
- Orca
architecture:
- name: "Plan y alcance"
  text: "Las guías de REIN ayudan a encontrar el comportamiento existente y a escribir una prueba de aceptación por tarea."
- name: "Pruebas que se pueden repetir"
  text: "La CLI resuelve qué comandos correr en el proyecto y guarda su resultado, incluido si pudieron arrancar."
- name: "Coordinación cuando aporta"
  text: "Orca permite repartir tareas con dependencias, conservar el estado de una ejecución y volver a la decisión que falta."
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/rein-agentic-kit
layout: essay
---

## <span id="una-decisión-de-ingeniería-que-se-puede-revisar"></span>Qué queda cuando termina el agente

Un agente puede entregar un diff y decir que el cambio está listo. Construyo REIN para poder seguir la historia desde la petición original hasta una prueba que otra persona pueda repetir. El problema aparece antes de escribir código: una solicitud como «agrega soporte para euros» puede ser un ajuste de configuración o un cambio que alcanza la forma de registrar importes.

REIN reúne guías para Claude Code y Codex, y una CLI que lee los comandos del proyecto, ejecuta pruebas y conserva sus resultados. Cuando hay tareas que pueden repartirse de verdad, Orca añade coordinación y permite retomar una ejecución. Para cambios delicados, REIN puede pedir una revisión independiente y vincularla a los archivos revisados. Si esos archivos cambian, la revisión anterior deja de estar vigente.

## <span id="la-escala-del-cambio-dicta-las-comprobaciones"></span>Un caso que puedes comprobar

En los [ejemplos públicos de REIN](https://github.com/luisfarfan/rein-agentic-kit#one-request-three-different-engineering-decisions), la misma petición sobre euros se prueba en tres repositorios de muestra. Uno ya tenía soporte desactivado. Otro guardaba únicamente dólares en su registro contable. El tercero dejaba abierta una pregunta sobre el proveedor externo. Lo interesante es que cada caso pide un trabajo distinto aunque el enunciado sea idéntico.

La CLI y las guías están disponibles como código abierto. En el [tutorial sobre pruebas que no arrancan](/writing/rein-verification-outcomes/) puedes verificar por tu cuenta cómo se distingue un problema de entorno de una prueba que sí se ejecutó y falló.
