---
lang: es
title: myDevDock
order: 110
area: lab
status: archived
group: lab
category: "Herramientas de desarrollo"
tagline: "Abre con un clic todos los repositorios que necesitas para una tarea."
description: "myDevDock es una app de escritorio que encuentra tus repositorios, muestra en qué estado están y te deja agruparlos para abrirlos juntos. Ya no la desarrollo, pero se puede descargar."
stack: [Tauri, Rust, React, Raycast]
cover: my-dev-dock
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/my-dev-dock" }
facts:
- { label: Versión, value: "v1.3.0" }
problem:
- "Una sola tarea puede tocar el backend, la web y la documentación. Al día siguiente toca recordar qué carpetas eran, en qué rama quedó cada una y dónde había cambios sin guardar."
solution:
- "myDevDock revisa una carpeta, encuentra todos los repositorios y te deja armar grupos. Un grupo se abre completo con un clic o desde Raycast, y de paso ves la rama y los cambios pendientes de cada uno."
architecture:
- name: "Entiende los monorepos"
  text: "Reconoce el proyecto principal en vez de listar cada paquete como si fuera otro repositorio."
- name: "Tus grupos no se pierden"
  text: "Volver a revisar las carpetas no toca los grupos que armaste."
limits:
- "El proyecto está archivado y no recibe mejoras."
---

En [esta nota](/writing/devhub-tauri/) cuento por qué los grupos se guardan aparte.
