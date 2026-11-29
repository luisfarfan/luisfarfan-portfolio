---
lang: es
title: myDevDock
order: 50
status: archived
group: project
featured: false
category: "Herramientas de desarrollo"
description: "Una app de escritorio para encontrar tus repositorios, ver su estado en Git y abrir juntos los que usas para un mismo trabajo."
stack:
- Tauri
- Rust
- React
- Raycast
architecture:
- name: "Escaneo local"
  text: "Detecta repositorios y reconoce la raíz de un monorepo antes de registrar sus paquetes como proyectos separados."
- name: "Aplicación de escritorio"
  text: "Tauri conecta el escáner en Rust con una interfaz React para ver ramas, cambios y tecnologías."
- name: "Grupos y Raycast"
  text: "Los grupos guardan rutas elegidas y las abren desde la app o mediante un comando de Raycast."
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/my-dev-dock
cover: my-dev-dock
layout: split
---

## <span id="volver-al-mismo-contexto"></span><span id="descubrimiento-local-y-accesos-repetibles"></span>Volver a la misma mesa de trabajo

Una tarea puede llevarte del backend a la web y luego a la documentación. Construí myDevDock para poder volver a abrir ese conjunto con una acción y ver, de paso, qué rama tenía activa o qué carpetas tenían cambios pendientes.

El escáner en Rust busca repositorios bajo la carpeta que le indiques. Si encuentra un monorepo, lo registra como una unidad. Los grupos se guardan aparte para que un nuevo escaneo deje intacto el conjunto que elegiste abrir. Puedes lanzar el grupo en el editor desde Tauri o generar un comando de Raycast. La [nota sobre grupos](/writing/devhub-tauri/) entra en esa decisión con un ejemplo.

Las versiones publicadas siguen disponibles en el [repositorio archivado](https://github.com/luisfarfan/my-dev-dock/releases). La versión 1.3 añadió una terminal integrada al espacio de trabajo.
