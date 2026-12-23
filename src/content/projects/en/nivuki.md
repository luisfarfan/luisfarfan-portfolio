---
lang: en
title: NIVUKI
order: 70
area: creation
status: prototype
group: project
category: "Interactive 3D worlds"
tagline: "A game for TikTok lives that people play from the chat."
description: "I wanted to try making an interactive game inside a live. It's a stand selling anticuchos, Peruvian grilled skewers: someone orders in the chat, a customer joins the line and Vivi cooks for them."
stack: [Three.js, TypeScript, Godot, GDScript]
cover: nivuki-demo
media: []
links: []
facts:
- { label: Format, value: "Vertical, for live streams" }
- { label: Code, value: "Private" }
origin:
- "I wanted to try making an interactive game inside a TikTok live, where people could play by writing in the chat. NIVUKI is that test."
solution:
- "The video shows La Brasita, an anticucho stand. When someone orders in the chat, a customer arrives, joins the line and waits while Vivi cooks."
- "If nobody writes, customers keep coming anyway, so the live doesn't come to a stop."
diagrams:
- id: nivuki-loop
  title: "From the chat to the stand"
  text: "Orders can come from TikTok, which is still experimental, or from a simulator I use for testing."
architecture:
- "The kitchen and the chat run separately. If the TikTok connection drops, the stand keeps going."
- "The simulator always repeats the same orders, so I can fix something and see the same thing again."
- "La Brasita is made with Three.js. I'm also trying another kitchen, Little Burger Club, in Godot."
limits:
- "It's a prototype and the code isn't public."
- "What you see in the video is a simulation. No real people are playing yet."
- "The TikTok connection is experimental."
---
