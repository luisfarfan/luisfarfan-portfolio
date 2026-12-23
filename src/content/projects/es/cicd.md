---
lang: es
title: cicd
order: 100
area: lab
status: open-source
group: lab
category: "Integración continua"
tagline: "Los pasos de GitHub Actions que se repetían en mis proyectos, en un solo sitio."
description: "Cuando arreglas algo en un proyecto, los demás se quedan con la versión vieja. Por eso junté esos pasos en un repositorio y los demás los usan desde ahí."
stack: [GitHub Actions, Rust, S3]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/cicd" }
facts:
- { label: Versión, value: "v0.1.0" }
- { label: Licencia, value: "Apache-2.0" }
problem:
- "Los mismos pasos terminan copiados en todos los proyectos. Corriges un error en uno y los otros se quedan como estaban."
solution:
- "Los junté en cinco acciones: preparan Rust, guardan archivos, revisan dependencias y relanzan trabajos que no arrancaron. Si corrijo algo, lo corrijo una vez."
- "La que relanza trabajos existe porque a veces GitHub no consigue una máquina y el trabajo ni empieza. Solo actúa en ese caso. Si una prueba corrió y falló, no la repite."
architecture:
- "Cada proyecto usa una versión fija, así que si cambio algo aquí no se le rompe a nadie."
- "Antes de usar un archivo generado, revisa de dónde salió."
limits:
- "Lo de guardar archivos lo probé con MinIO. Me falta probarlo con Cloudflare R2 y AWS S3."
- "Es para repositorios privados. En los públicos, GitHub ya te da ese almacenamiento."
---
