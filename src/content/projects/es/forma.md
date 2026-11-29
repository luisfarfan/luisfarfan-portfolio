---
lang: es
title: FORMA
order: 30
status: pre-alpha
group: project
featured: false
category: "Diseño tipográfico"
description: "Un editor de fuentes de código abierto con núcleo en Rust, construido para que una persona y un agente puedan trabajar sobre la misma tipografía."
stack:
- Rust
- MCP
- OpenType
architecture:
- name: "El documento"
  text: "El modelo guarda glifos, curvas, componentes, métricas y el historial de cambios."
- name: "Operaciones compartidas"
  text: "La CLI y MCP usan el mismo motor. Las revisiones permiten detectar si alguien editó un glifo entre una lectura y una escritura."
- name: "Exportación"
  text: "El núcleo valida la geometría, renderiza especímenes y usa fontc para compilar archivos TTF y WOFF2."
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/forma
cover: forma
layout: essay
---

## <span id="de-los-contornos-al-archivo-de-fuente"></span>Una letra tiene que funcionar dentro de una fuente

En FORMA estoy construyendo un editor de tipografía de código abierto. Dibujar una «O» es solo el comienzo. También hay que cerrar sus contornos, decidir cuánto espacio deja a cada lado y comprobar cómo se lee junto con otras letras. La muestra de esta página salió de una prueba pequeña: dibujar varios glifos, corregir la geometría y exportar un TTF instalable.

El motor en Rust administra el documento y sus operaciones. La terminal y los clientes MCP pueden dibujar contornos, ajustar métricas, renderizar una vista previa y exportar la fuente. Un agente edita sobre una revisión concreta. Si una persona acaba de cambiar ese glifo, el motor detecta el conflicto. El historial conserva quién hizo cada edición y permite deshacerla. Las operaciones destructivas pasan primero por una aprobación.

## <span id="elegir-el-núcleo-antes-que-la-interfaz"></span>El motor está primero

FORMA está en prealfa. El [repositorio](https://github.com/luisfarfan/forma#what-works-today) documenta el núcleo, la CLI y MCP, con exportación de TTF y WOFF2. El trazado de letras a partir de imágenes forma parte del trabajo en curso. La aplicación gráfica completa y los instaladores siguen en la hoja de ruta.
