---
lang: es
title: cicd
order: 100
area: lab
status: open-source
group: lab
category: "Integración continua"
tagline: "Los pasos de GitHub Actions que se repetían en mis proyectos, ahora en un solo lugar."
description: "cicd es un conjunto de acciones para GitHub Actions que comparto entre mis repositorios: preparar Rust, guardar archivos generados, revisar dependencias y reintentar trabajos que no arrancaron."
stack: [GitHub Actions, Rust, S3]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/cicd" }
facts:
- { label: Versión, value: "v0.1.0" }
- { label: Licencia, value: "Apache-2.0" }
problem:
- "Los mismos pasos terminan copiados en cada proyecto. Cuando corriges un error en uno, los demás se quedan con la versión vieja."
solution:
- "Reuní esos pasos en cinco acciones que todos mis repositorios usan. Una corrección se hace una vez."
- "Una de ellas resuelve un caso molesto: a veces GitHub no consigue una máquina y el trabajo nunca empieza. La acción lo vuelve a lanzar, pero solo en ese caso. Si una prueba corrió y falló, no la repite para esconder el error."
architecture:
- name: "Versiones fijas"
  text: "Cada proyecto apunta a una versión exacta, así un cambio aquí no rompe a nadie por sorpresa."
- name: "Archivos con origen comprobado"
  text: "Antes de usar un archivo generado, se verifica qué proceso lo creó."
limits:
- "El guardado de archivos se probó con MinIO. Falta probarlo con Cloudflare R2 y AWS S3."
- "Está pensado para repositorios privados. En uno público, GitHub ya incluye ese almacenamiento."
---
