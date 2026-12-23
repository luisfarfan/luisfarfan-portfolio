---
lang: en
title: NIVUKI
order: 70
area: creation
status: prototype
group: project
category: "Interactive 3D worlds"
tagline: "A 3D game for TikTok lives, where the audience takes part by writing in the chat."
description: "NIVUKI is an experiment: a game that happens inside a TikTok live. The characters follow their own routine and, when someone asks for something in the chat, it happens in the scene."
stack: [Three.js, TypeScript, Godot, GDScript]
cover: nivuki-demo
media: []
links: []
facts:
- { label: Format, value: "Vertical, for live streams" }
- { label: Code, value: "Private" }
origin:
- "I wanted to try out how to make an interactive game inside a TikTok live, where people don't just watch but play from the chat."
- "NIVUKI started as that test."
problem:
- "In a live stream, the audience writes and almost nothing happens. The message scrolls up the screen and disappears."
- "Games that respond to chat have the opposite problem: when nobody writes, they stand still and get boring."
solution:
- "In La Brasita, the skewer stand in the video, an order from the chat becomes a customer who arrives, queues and waits while Vivi cooks."
- "If nobody writes, the stand keeps running. Customers arrive, Vivi cooks and the line moves. The chat adds life to a world that already has some."
diagrams:
- id: nivuki-loop
  title: "From a message to the scene"
  text: "Orders come from TikTok, still experimentally, or from a simulator I use for rehearsals. The scene treats them the same."
architecture:
- name: "The world and the chat are separate"
  text: "The kitchen, the line and the customers move on their own. Chat only adds orders, so if the connection drops, the scene carries on."
- name: "It can be rehearsed"
  text: "The simulator always repeats the same sequence of orders, so I can fix a detail and watch it again."
- name: "Two different tries"
  text: "La Brasita is made with Three.js. I'm exploring Little Burger Club, another kitchen, in Godot."
limits:
- "It is a prototype and the code isn't public."
- "The video shows a simulation, without a real audience."
- "The TikTok connection is experimental."
---
