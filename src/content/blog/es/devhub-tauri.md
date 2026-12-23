---
lang: "es"
title: "Abrir un proyecto significa abrir varias carpetas"
description: "Una tarea casi nunca es una sola carpeta. Cómo guardo los grupos en myDevDock para que buscar repositorios no los desarme."
date: "2026-04-22"
tags: ["engineering", "developer-tools"]
archive: true
repositories: [{"name": "myDevDock", "url": "https://github.com/luisfarfan/my-dev-dock"}]
media: ["my-dev-dock"]
series: open-source
projects: [my-dev-dock]
---

Si estoy cambiando una API y su web, al día siguiente quiero abrir las dos, y también la documentación. En [myDevDock](/projects/my-dev-dock/) armo un grupo con esas carpetas y las abro juntas en el editor.

## Buscar repositorios no toca los grupos

Digamos que tienes una carpeta con `tienda-web/`, `ventas-api/` y un monorepo `herramientas/` con su `pnpm-workspace.yaml`. myDevDock encuentra los tres y no te llena la lista con cada paquete del monorepo. Armas un grupo con `tienda-web/` y `ventas-api/`. Si después buscas de nuevo y aparece `docs/`, tu grupo se queda como estaba.

Por eso guardo los grupos aparte de lo que encuentra el escáner. Lo que hay en el disco puede cambiar, pero qué carpetas van juntas lo decides tú.

## También desde Raycast

La app está hecha con Tauri y React. Tauri abre las carpetas en el editor, y también se puede generar un Script Command de Raycast para abrir ese mismo grupo sin entrar a la app. En el [README](https://github.com/luisfarfan/my-dev-dock#in-practice) se ve cómo funciona de las dos formas.

El repositorio ya está archivado.
