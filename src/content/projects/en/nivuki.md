---
lang: en
title: NIVUKI
order: 70
area: creation
status: prototype
group: project
category: "Interactive 3D worlds"
tagline: "A game for TikTok lives that people play from the chat."
description: "I wanted to try making an interactive game inside a live. It's a stand selling anticuchos, Peruvian grilled skewers: people order in the chat, show up in line with their name, and Vivi cooks for them, chats and says thanks."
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
- "The video shows La Brasita, an anticucho stand on a corner. You write “two salchipapas please”, the game understands the order, you show up in line with your name and Vivi makes it for you. Each dish is cooked its own way, on the grill, in the fryer or in the pot."
- "Vivi reads the comments too. Every so often she picks one and answers it in her own voice, knowing what is going on at the stand. And if nobody writes, customers keep coming anyway, so the live doesn't come to a stop."
capabilities:
- "Likes and votes change the scene. The sun can set, night can fall or it can start raining."
- "There is a cat, Michi. When everyone fills its bar together, the grill bursts into flames."
- "Whoever supports more goes first, but one in every six turns is for the person who has waited longest."
- "It always says on screen that Vivi is an AI."
- "After the live, one command cuts clips of the best moments."
diagrams:
- id: nivuki-loop
  title: "From the chat to the stand"
  text: "Orders can come from TikTok, which is still experimental, or from a simulator I use for testing."
architecture:
- "The kitchen and the chat run separately. If the TikTok connection drops or the AI doesn't answer, the stand keeps going and Vivi uses lines she already has."
- "To test it without people I made a simulated audience that comes in, chats, orders and leaves. It can be a quiet night with five people or one with over a thousand, trolls included. It can be repeated exactly, so I can fix something and see it again."
- "La Brasita is made with Three.js. I'm also trying another kitchen, Little Burger Club, in Godot."
limits:
- "It's a prototype and the code isn't public."
- "What you see in the video is a simulation. No real people are playing yet."
- "The TikTok connection is experimental."
---
