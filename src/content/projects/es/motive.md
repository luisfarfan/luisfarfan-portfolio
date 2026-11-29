---
lang: es
title: MOTIVE
order: 10
status: experimental
group: project
featured: false
category: "Grabación y streaming"
description: "Un estudio de grabación y streaming de código abierto para Apple Silicon, con un motor local que puedes controlar desde el editor, la terminal o un agente."
stack:
- Rust
- GPUI
- libobs
- MCP
architecture:
- name: "Captura y salidas"
  text: "libobs se encarga de captura, audio y video. La grabación y el streaming tienen controles independientes."
- name: "Editor nativo"
  text: "GPUI reúne el lienzo, las escenas, las capas y la mezcla de audio."
- name: "Un motor en Rust"
  text: "La interfaz, la CLI y MCP trabajan sobre la misma sesión y usan las mismas reglas para editarla."
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/motive
cover: motive
layout: split
---

## <span id="una-producción-tres-formas-de-controlarla"></span>Una escena que todos ven igual

Estoy construyendo MOTIVE como un estudio de producción en directo para Apple Silicon. La idea es poder montar una escena, mezclar audio y lanzar una salida desde una aplicación nativa. Si también quieres automatizar una parte del directo, la terminal o un agente pueden trabajar sobre esa misma producción.

Una fuente de cámara o de pantalla puede reaparecer en varias escenas. Una capa toma esa fuente y le da posición, tamaño y orden dentro de su escena. Así, mover la cámara en un diseño vertical deja intacta su posición en el horizontal. El proyecto guarda esas decisiones para volver a abrir la producción más adelante.

## <span id="el-desafío-de-editar-durante-un-directo"></span>Lo difícil empieza cuando cambia algo en directo

Un comando que llega tarde puede partir de una versión de la escena que ya cambió. MOTIVE comprueba esa revisión antes de aplicar la edición. También separa la grabación de la salida de streaming. Si necesito detener una, puedo hacerlo sin parar la otra. Rust mantiene el estado, libobs hace el trabajo audiovisual y GPUI lo presenta en pantalla.

## Qué se puede probar

La vista previa para desarrolladores permite componer escenas, capturar, mezclar audio y probar grabación y streaming local. El [repositorio público](https://github.com/luisfarfan/motive) incluye resultados de pruebas de sesiones y explica los escenarios que aún requieren validación. La distribución como aplicación y la fiabilidad con más combinaciones de equipos de captura siguen en desarrollo.
