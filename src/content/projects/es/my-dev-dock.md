---
lang: es
title: myDevDock
order: 110
area: lab
status: archived
group: lab
category: "Herramientas de desarrollo"
tagline: "Abre con un clic todos los repositorios de una tarea."
description: "Una sola tarea puede necesitar el backend, la web y la documentación. En myDevDock los agrupas y los abres juntos. Ya no la desarrollo, pero todavía se puede descargar."
stack: [Tauri, Rust, React, Raycast]
cover: my-dev-dock
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/my-dev-dock" }
facts:
- { label: Versión, value: "v1.3.0" }
problem:
- "Dejas una tarea a medias y al día siguiente tienes que acordarte de qué carpetas eran, en qué rama quedó cada una y dónde tenías cambios sin guardar."
solution:
- "myDevDock busca los repositorios que tienes en una carpeta y te deja armar grupos. Abres el grupo completo con un clic o desde Raycast, y ahí mismo ves la rama y los cambios pendientes de cada uno."
architecture:
- "Si tienes un monorepo, reconoce el proyecto principal y no te llena la lista con cada paquete."
- "Puedes volver a buscar repositorios y tus grupos se quedan como los armaste."
limits:
- "Está archivado y ya no le agrego nada."
---

En [esta nota](/writing/devhub-tauri/) cuento por qué los grupos se guardan aparte.
