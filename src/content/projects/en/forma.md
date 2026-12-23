---
lang: en
title: FORMA
order: 60
area: creation
status: pre-alpha
group: project
category: "Type design"
tagline: "Give it a picture of an alphabet and it gets you the typeface."
description: "I wanted our own letters for PROXIMA's banners. The editor I wanted to use was paid, and drawing a letter from scratch was hard for me. With FORMA I start from a picture and get a font you can install."
stack: [Rust, MCP, SQLite, fontc]
media: [forma-sheet, forma-neon, forma-claude, forma-codex]
links:
- { name: GitHub, url: "https://github.com/luisfarfan/forma" }
- { name: "Connect an agent", url: "https://github.com/luisfarfan/forma/blob/main/docs/guides/connect-agents.md" }
facts:
- { label: Version, value: "0.0.1" }
- { label: License, value: "MIT or Apache-2.0" }
- { label: Functions for agents, value: "62" }
- { label: Graphical editor, value: "Not yet" }
origin:
- "The type editor I wanted to use was paid, and making a letter from scratch was very hard for me."
- "We were just then building Creative Lab, the part of PROXIMA that makes the stores' banners. I wanted them to have their own letters, the kind that surprise you, not the usual ones. So I made FORMA."
solution:
- "You give it the picture with the alphabet and FORMA takes out each letter. From those letters it builds the missing accents and symbols, and adjusts the space between them."
- "Then you go through them one by one and say which ones stay. If you don't like one, you fix it or ask Claude Code or Codex. If the agent tries to change something you just touched, FORMA doesn't let it."
capabilities:
- "It exports TTF and WOFF2, to install the font or use it on a website."
- "It finds drawing errors you can't see at a glance, like an open stroke or a repeated point, and fixes them."
- "It adjusts the space between each pair of letters by itself, like A and V."
- "From the letters a font already has it builds signs like ×, °, ™ and º."
- "An agent can also draw letters from scratch."
- "It records who made each change, and you can undo it."
diagrams:
- id: forma-image
  title: "From the picture to the font"
  text: "FORMA does the repetitive part and stops when it's your turn to review."
- id: forma-engine
  title: "You and the agent use the same thing"
  text: "You both go through the same rules, and neither can skip them."
architecture:
- "If something needs your approval, the program won't do it until you give it, however much the agent insists."
- "The agent only gets into the folders you allow."
verified:
- "On December 21, 2026 I made Forma Neon from three pictures. It has 119 characters, with Ñ, accents and numbers. It took 29 minutes, not counting the pictures, and I didn't have to redraw any letter."
- "I also asked Claude Code and Codex to draw H, O, n and o from scratch. Both managed it."
- "All three fonts passed the OTS, HarfBuzz and fontspector checks."
limits:
- "It's just getting started and you have to compile it yourself."
- "It has no window yet. You use it from the terminal or with an agent."
- "Variable fonts are still in development."
---
