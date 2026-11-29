---
lang: es
title: NIVUKI
order: 40
status: prototype
group: project
featured: false
category: "Mundos 3D interactivos"
description: "Un experimento de mundos 3D verticales para directos, con personajes autónomos y una audiencia que puede participar en la escena."
stack:
- Three.js
- TypeScript
- Godot
- GDScript
architecture:
- name: "NIVUKI WORLDS"
  text: "Three.js y TypeScript ejecutan la escena. Clientes, pedidos y animaciones siguen avanzando aunque no lleguen eventos nuevos."
- name: "Eventos de audiencia"
  text: "Un simulador permite repetir escenas. Un puente experimental con MOTIVE Connect lleva eventos de TikTok al mismo modelo."
- name: "Little Burger Club"
  text: "El prototipo nativo en Godot explora, por separado, otra cocina autónoma para directos."
media:
- nivuki-demo
links: []
cover: nivuki
layout: split
---

## <span id="diseñar-una-escena-que-siga-viva"></span><span id="separar-el-mundo-de-los-eventos-del-directo"></span>Una cocina que sigue viva cuando el chat se calla

En NIVUKI WORLDS estoy probando una idea para los directos: que pedir desde el chat tenga una consecuencia dentro de la escena. En La Brasita, el puesto virtual del video, un pedido puede convertirse en un cliente que hace cola y espera mientras Vivi cocina. El encuadre vertical deja el puesto en primer plano y mantiene visible lo que ocurre alrededor.

El mundo corre por su cuenta. Una vez que llega un pedido, la cola y la cocina siguen avanzando. Separé los eventos de audiencia de la simulación para poder ensayar entradas, pedidos o reacciones con una secuencia reproducible. También hay un puente experimental con MOTIVE Connect para recibir eventos de TikTok. El video de esta ficha muestra la simulación de La Brasita.

Hay una segunda línea, **Little Burger Club**, que prueba clientes, pedidos y preparación autónomos en una cocina hecha en Godot. Las dos son prototipos. La pregunta común es cuánto puede hacer el mundo por su cuenta y dónde tiene sentido que entre la audiencia.
