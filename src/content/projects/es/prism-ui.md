---
lang: es
title: PRISM UI
order: 30
area: agents
status: open-source
group: project
category: "Sistemas de diseño"
tagline: "Botones, tablas y menús para hacer apps de Mac en Rust."
description: "Estoy haciendo varias apps de escritorio en Rust y no quería diseñar lo mismo en cada una. PRISM UI es lo que comparten, con el mismo efecto de vidrio que trae la Mac."
stack: [Rust, GPUI, GPUI Kit, AppKit]
cover: prism-hero
media: [prism-refraction, prism-languages, prism-workspace, prism-palette, prism-material, prism-minimal]
links:
- { name: GitHub, url: "https://github.com/luisfarfan/prism-ui" }
- { name: crates.io, url: "https://crates.io/crates/prism-ui" }
facts:
- { label: Versión, value: "0.4.0" }
- { label: Licencia, value: "MIT o Apache-2.0" }
- { label: Plataforma, value: "macOS 26 o posterior" }
origin:
- "Tengo varias apps en Rust y todas necesitan botones, tablas, menús y barras laterales. No quería hacerlos de nuevo en cada una, ni que cada app pareciera hecha por una persona distinta."
- "Así que los puse en un solo lugar. Si mejoro algo ahí, les sirve a todas."
solution:
- "Los componentes ya vienen diseñados, y el vidrio se lo pide directo a macOS. Es el Liquid Glass de verdad, el que deforma lo que tiene detrás. Cuando se imita con un desenfoque, se nota."
- "Si tu Mac no lo tiene, o activaste «Reducir transparencia», usa otra cosa y te avisa cuál."
capabilities:
- "Trae cuatro estilos: Liquid Glass, Material Expressive, Professional y Minimal. Puedes cambiar de uno a otro con la app abierta."
- "Le das el color de tu marca y saca toda la paleta, cuidando que el texto se lea."
- "Se puede usar con teclado y respeta los ajustes de accesibilidad de la Mac."
- "Tiene tablas, árboles, formularios, terminales y vistas de código."
- "Incluye una herramienta que dibuja cada pantalla y avisa si hay texto cortado o botones encimados."
diagrams:
- id: prism-materials
  title: "Cómo elige el vidrio"
  text: "Tú le dices «quiero vidrio en esta barra». PRISM UI mira tu versión de macOS y tus ajustes, y usa lo mejor que haya."
architecture:
- "Usa solo funciones públicas de macOS."
- "Los campos y las tablas funcionan sobre GPUI Kit. El diseño, el vidrio y las animaciones los pone PRISM UI."
- "El vidrio más vistoso gasta más procesador y memoria. Publiqué las mediciones, también las que salieron mal."
verified:
- "Las apps de escritorio de <a href=\"/projects/forjen/\">FORJEN</a> y <a href=\"/projects/aegis/\">AEGIS</a> ya están hechas con PRISM UI."
- "En mis pruebas anda cerca de los 120 cuadros por segundo, menos cuando cambias el tamaño de la ventana."
limits:
- "Todavía no llega a la versión 1.0."
- "Lo he visto funcionar bien solo en Mac con Apple silicon. En Windows y Linux compila, pero no he revisado cómo se ve."
- "Todo lo medí en una sola computadora."
---
