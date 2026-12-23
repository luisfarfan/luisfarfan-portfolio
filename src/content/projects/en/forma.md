---
lang: en
title: FORMA
order: 60
area: creation
status: pre-alpha
group: project
category: "Type design"
tagline: "Give it a picture of an alphabet and get back a complete typeface."
description: "FORMA is an open-source editor for making typefaces with help from AI. It turns the letters in a picture into a font you can install, and you decide which letters stay."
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
- "Right then we were building Creative Lab, the part of PROXIMA that makes banners for stores. I wanted them to have their own typefaces, the kind that surprise you, not the same ones everybody uses."
- "That is where FORMA came from: being able to imagine an alphabet, have it in a picture and turn it into a real typeface."
problem:
- "You can have a beautiful alphabet in a picture and not be able to write a single word with it. To use it, someone has to redraw every letter, add accents, numbers and symbols, and adjust the space between them."
- "It is long work that takes experience and specialized software. That is why most of us end up using the same fonts."
solution:
- "FORMA recognizes the letters in the picture and turns them into editable outlines. Then it builds the missing accents and symbols from the letters it already has, and adjusts the spacing."
- "You go letter by letter and approve or reject. You can also ask an agent such as Claude Code or Codex to draw or fix. If it tries to change something you just touched, FORMA stops it."
capabilities:
- name: "From picture to letters"
  text: "Turns a picture of an alphabet into letters you can edit."
- name: "Fills in what is missing"
  text: "Builds accents and symbols in the same style as the letters it already has."
- name: "You approve each letter"
  text: "You see what it did and decide what stays."
- name: "An agent can draw"
  text: "Claude Code and Codex use the same functions you do, under the same rules."
- name: "Exports real fonts"
  text: "TTF and WOFF2, ready to install or use on a website."
- name: "Keeps the history"
  text: "You know who made each change, you or the agent, and can undo it."
diagrams:
- id: "forma-image"
  title: "From a picture to a typeface"
  text: "FORMA does the repetitive work and stops for you to review. No letter counts as good until you approve it."
- id: "forma-engine"
  title: "A single way in"
  text: "The terminal and the agent use the same functions and go through the same rules. There is no side door around them."
architecture:
- name: "The rules are in the engine"
  text: "They don't depend on the agent being careful. If something needs your approval, the engine won't run it without one."
- name: "It only sees what you show it"
  text: "The agent works only in the folders you allow."
verified:
- name: "A complete typeface"
  text: "On December 21, 2026 I made Forma Neon from three pictures of letters and symbols. It has 119 characters, including Ñ, accents and numbers. It took 29 minutes, not counting the pictures, and no letter had to be redrawn."
- name: "Two agents, one assignment"
  text: "I asked Claude Code and Codex to draw the letters H, O, n and o from scratch. Both managed it without errors."
- name: "Fonts that work"
  text: "All three passed OTS, HarfBuzz and fontspector, which check that a font is well made."
limits:
- "It is at a very early stage and has to be compiled from source."
- "It has no published window or canvas yet: today you use it from the terminal or through an agent."
- "Variable fonts are still in development."
---
