---
lang: "es"
title: "Abrir un proyecto significa abrir varias carpetas"
description: "Por qué myDevDock separa lo que descubre en el disco de los repositorios que quiero abrir juntos, con un ejemplo de monorepo y Raycast."
date: "2026-04-22"
tags: ["engineering", "developer-tools"]
archive: true
repositories: [{"name": "myDevDock", "url": "https://github.com/luisfarfan/my-dev-dock"}]
media: ["my-dev-dock"]
series: open-source
projects: [my-dev-dock]
---

Si estoy cambiando una API y su interfaz, al día siguiente quiero volver al backend, al frontend y a la documentación juntos. Mi unidad de trabajo es ese grupo. En [myDevDock](/projects/my-dev-dock/) guardé esa idea como una selección explícita de carpetas, que se puede abrir en el editor con una acción.

## Descubrir y abrir son dos tareas distintas

Imagina una carpeta con `tienda-web/`, `ventas-api/` y un monorepo `herramientas/` con un `pnpm-workspace.yaml`. El escáner busca repositorios, reconoce la raíz del monorepo y evita registrar cada paquete que contiene. A continuación puedo crear un grupo con `tienda-web/` y `ventas-api/`. Un segundo escaneo puede descubrir `docs/` y dejar mi grupo tal como lo armé.

## El grupo como comando local

El escritorio está hecho con Tauri y React. Tauri abre las rutas elegidas en el editor. La app también puede generar un Script Command de Raycast para lanzar exactamente ese grupo. La decisión de qué carpetas van juntas se toma una vez y sirve en ambos sitios.

El [README](https://github.com/luisfarfan/my-dev-dock#in-practice) muestra el lanzamiento desde el escritorio y Raycast. El repositorio está archivado, pero el caso sigue siendo útil: una herramienta puede encontrar más cosas con cada escaneo y seguir respetando la selección que hiciste para trabajar.
