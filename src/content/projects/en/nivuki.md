---
lang: en
title: NIVUKI
order: 40
status: prototype
group: project
featured: false
category: "Interactive 3D worlds"
description: "An experiment in vertical 3D worlds for livestreams, with autonomous characters and an audience that can take part in the scene."
stack:
- Three.js
- TypeScript
- Godot
- GDScript
architecture:
- name: "NIVUKI WORLDS"
  text: "Three.js and TypeScript run the world. Customers, orders, and animations keep moving between audience events."
- name: "Audience events"
  text: "A simulator replays scenarios. An experimental MOTIVE Connect bridge feeds TikTok events into the same model."
- name: "Little Burger Club"
  text: "A separate native Godot prototype explores another autonomous kitchen for livestreams."
media:
- nivuki-demo
links: []
cover: nivuki
layout: split
---

## <span id="designing-a-scene-that-stays-alive"></span><span id="keeping-world-state-separate-from-stream-events"></span>A kitchen that stays open when chat goes quiet

In NIVUKI WORLDS, I’m trying out a way for a livestream audience to change what happens on screen. At La Brasita, the virtual food stand in the video, an order becomes a customer who queues up and waits while Vivi cooks. The vertical frame keeps the stand in the foreground with room for the street around it.

The world keeps running between audience events. Once an order comes in, the queue and kitchen have their own work to do. Keeping audience events separate makes it possible to rehearse arrivals, orders, and reactions with a repeatable sequence. An experimental bridge through MOTIVE Connect also brings in TikTok events. The video here shows the La Brasita simulation.

**Little Burger Club** is a separate prototype in Godot, with its own autonomous customers and kitchen. Both builds explore the same question: what can a scene do on its own, and where can a viewer take part?
