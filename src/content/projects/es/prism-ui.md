---
lang: es
title: PRISM UI
order: 30
area: agents
status: open-source
group: project
category: "Sistemas de diseño"
tagline: "Componentes para crear apps de escritorio en Rust que se ven como apps de Mac de verdad."
description: "PRISM UI es una librería de componentes para hacer aplicaciones de escritorio en Rust: botones, tablas, menús, barras laterales. En Mac usa el efecto de vidrio del propio sistema, Liquid Glass, en vez de imitarlo."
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
- "Estoy haciendo varias apps de escritorio en Rust. Todas necesitan botones, tablas, menús y barras laterales, y no quería diseñar lo mismo una y otra vez ni que cada app pareciera de una persona distinta."
- "PRISM UI nació para eso: una sola base para todas mis apps. Lo que mejoro ahí les sirve a las demás."
problem:
- "Si quieres hacer una app de escritorio, lo más común es meter una página web dentro de una ventana. Funciona, pero gasta mucha memoria. La alternativa es hacerla nativa en Rust, y ahí casi todo el diseño corre por tu cuenta."
- "En 2025 Apple cambió el aspecto de Mac con Liquid Glass, un vidrio que deforma lo que tiene detrás. Imitarlo con un simple desenfoque se nota."
solution:
- "PRISM UI trae los componentes ya diseñados y le pide el vidrio a macOS directamente. Si el sistema no lo tiene, o si la persona activó «Reducir transparencia», elige la mejor alternativa y te dice cuál usó."
- "Incluye cuatro estilos visuales completos. Puedes cambiar de uno a otro con la app abierta, sin perder lo que estabas haciendo."
capabilities:
- name: "Vidrio real"
  text: "Barras laterales, menús y ventanas flotantes usan el material del sistema."
- name: "Cuatro estilos"
  text: "Liquid Glass, Material Expressive, Professional y Minimal, en claro y oscuro."
- name: "Tu color de marca"
  text: "A partir de un color genera la paleta completa y comprueba que el texto se lea bien."
- name: "Accesible"
  text: "Funciona con teclado y respeta los ajustes de contraste, movimiento y transparencia del sistema."
- name: "Componentes para apps serias"
  text: "Tablas, árboles, formularios, terminales, registros y vistas de código."
- name: "Se revisa sola"
  text: "Una herramienta dibuja cada pantalla y avisa si hay texto cortado, botones encimados o poco contraste."
diagrams:
- id: prism-materials
  title: "Cómo elige el material"
  text: "Tú pides «vidrio para esta barra». PRISM UI mira la versión del sistema, la accesibilidad y dónde va la barra, y escoge el mejor material disponible."
architecture:
- name: "Sin trucos con el sistema"
  text: "Usa solo funciones públicas de macOS y no modifica las librerías sobre las que está hecha."
- name: "Sobre una base que ya existe"
  text: "El comportamiento de los campos y las tablas viene de GPUI Kit. PRISM UI pone el diseño, los materiales y el movimiento."
- name: "Dice cuánto cuesta"
  text: "El vidrio más avanzado consume más procesador y memoria. Las mediciones están publicadas, también las que salieron mal."
verified:
- name: "Fluida"
  text: "En las pruebas se mantuvo cerca de 120 cuadros por segundo, salvo al cambiar el tamaño de la ventana."
- name: "Ya se usa"
  text: "Las apps de escritorio de <a href=\"/projects/forjen/\">FORJEN</a> y <a href=\"/projects/aegis/\">AEGIS</a> están hechas con PRISM UI."
limits:
- "Todavía no llega a la versión 1.0."
- "El aspecto está comprobado solo en Mac con Apple silicon. En Windows y Linux compila, pero no he validado cómo se ve."
- "Las mediciones son de una sola computadora."
---
