---
lang: es
title: Rumia
order: 60
status: experimental
group: lab
featured: false
category: "Conocimiento personal"
description: "Una base de conocimiento personal para volver a encontrar lo que guardas en enlaces, videos, imágenes y notas de voz."
stack:
- Python
- Next.js
- PostgreSQL
architecture:
- name: "Lectura según el formato"
  text: "Los artículos aportan texto. En video, el sistema combina transcripción y análisis de fotogramas cuando puede acceder al medio."
- name: "Búsqueda y fuentes"
  text: "El material extraído queda disponible para buscar. Cada entrada conserva la referencia original para volver a la fuente."
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/rumia
layout: essay
---

## <span id="recuperar-lo-que-ya-guardaste"></span><span id="conservar-la-relación-con-la-fuente"></span>Guardar un enlace es la parte fácil

Con Rumia estoy explorando cómo volver a encontrar una idea cuando solo recuerdas un fragmento. Puede haber estado en un artículo, en un video o escrito encima de una imagen. El experimento recibe material por Telegram y arma una entrada que puedes buscar desde la web.

El procesamiento depende de qué expone la fuente. De un artículo puede extraer el texto, de un video accesible puede transcribir el audio y leer fotogramas, y de algunas redes solo puede recuperar el texto y la imagen de la vista previa. Conservar el enlace original permite volver a la pieza para comprobar si la síntesis hizo justicia al contenido.

El [prototipo es público](https://github.com/luisfarfan/rumia#límites-conocidos) y requiere configurar varios servicios. Los PDF se guardan como archivos y todavía quedan fuera de la extracción de texto. La síntesis generada puede sumar contexto propio. Conviene volver a la fuente antes de citarla.
